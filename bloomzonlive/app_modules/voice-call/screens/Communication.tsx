import { View, Text, Alert, Platform } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import useUser from "../../../hooks/useUser";
import { bloomzonlive_api } from "../../../configs/api";
import { getErrorMessage } from "../../../logics/date";
import { VoiceCall } from "../types/voicecall.types";

// Conditional imports for web compatibility
let createAgoraRtcEngine: any;
let ChannelProfileType: any;
let ClientRoleType: any;
let IRtcEngine: any;

// Initialize with web fallback by default
const { 
  createAgoraRtcEngine: webCreateAgoraRtcEngine,
  ChannelProfileType: webChannelProfileType,
  ClientRoleType: webClientRoleType,
  IRtcEngine: webIRtcEngine,
} = require('../../../utils/agora-web-fallback');

createAgoraRtcEngine = webCreateAgoraRtcEngine;
ChannelProfileType = webChannelProfileType;
ClientRoleType = webClientRoleType;
IRtcEngine = webIRtcEngine;

// Only try to load native Agora SDK on non-web platforms
if (Platform.OS !== 'web') {
  try {
    const agoraModule = require('react-native-agora');
    if (agoraModule && typeof agoraModule.createAgoraRtcEngine === 'function') {
      createAgoraRtcEngine = agoraModule.createAgoraRtcEngine;
      ChannelProfileType = agoraModule.ChannelProfileType;
      ClientRoleType = agoraModule.ClientRoleType;
      IRtcEngine = agoraModule.IRtcEngine;
      console.log('Agora SDK loaded successfully for native platform');
    }
  } catch (error) {
    console.warn('Agora SDK not available on this platform:', error);
    // Keep using web fallback
  }
}

// Type definitions for TypeScript compatibility
type WebIRtcEngine = typeof webIRtcEngine;
type NativeIRtcEngine = any; // Will be replaced if native module loads

export interface Props {
  item: VoiceCall;
  joined: boolean;
  setJoined: (joined: boolean) => void;
  loudSpeaker:boolean
}

const APP_ID = process.env.EXPO_PUBLIC_AGORA_APP_ID ?? "";

const Communication: React.FC<Props> = ({ item, joined, setJoined, loudSpeaker}) => {
  const { user } = useUser();
  const userToken = (user as any)?.token;

  const [CHANNEL_NAME] = useState<string>(item.channelName);
  const [UID] = useState<number>(item.id);
  const [hostUid, setHostUid] = useState<number>();
  const [token, setToken] = useState<string>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [audience, setAudience] = useState<string[]>([]);

  const agoraEngine = useRef<any>(null);

  // 🔑 Fetch token from backend
  const generateAgoraToken = async () => {
    try {
      setLoading(true);
      const res = await bloomzonlive_api.post(`/get-agora-token/`, {
        channelName: CHANNEL_NAME,
        uid: UID,
        role: "communicator",
      });
      const data = await res.data;
      setToken(data.token);
    } catch (err) {
      console.error("Error fetching token:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // 🎬 Initialize Agora engine
  const initAgora = async () => {
    if (!APP_ID || !CHANNEL_NAME || !UID || !token) {
      Alert.alert("Missing parameters");
      return;
    }

    try {
      console.log("🎤 Initializing Agora Engine...");
      setJoined(false);

      const engine = createAgoraRtcEngine();
      engine.initialize({
        appId: APP_ID,
        channelProfile: ChannelProfileType.ChannelProfileCommunication,
      });

      agoraEngine.current = engine;

      // 🔔 Register event handlers
      engine.registerEventHandler({
        onJoinChannelSuccess: () => {
          console.log("✅ Joined channel successfully");
          setJoined(true);
        },
        onUserJoined: (_, remoteUid) => {
          console.log(`👤 Remote user joined: ${remoteUid}`);
          setAudience((prev) => [...prev, remoteUid.toString()]);
          if (remoteUid === UID) setHostUid(remoteUid);
        },
        onUserOffline: (_, remoteUid) => {
          console.log(`❌ User left: ${remoteUid}`);
          setAudience((prev) => prev.filter((e) => e !== remoteUid.toString()));
        },
        onError: (err) => {
          console.error("Agora Error:", JSON.stringify(err));
          setError(getErrorMessage(err));
        },
      });

      // 🎙️ Enable audio (no video needed for voice call)
      engine.enableAudio();

      // 🔄 Join channel
      engine.joinChannel(token, CHANNEL_NAME, UID, {
        clientRoleType: ClientRoleType.ClientRoleBroadcaster,
      });
    } catch (err) {
      console.error("Agora Init Error:", err);
      Alert.alert("Error initializing Agora");
    }
  };

  // 🔄 Lifecycle: fetch token on mount
  useEffect(() => {
    if (UID && CHANNEL_NAME) {
      generateAgoraToken();
    }
  }, [UID, CHANNEL_NAME]);

  // 🔄 Lifecycle: initialize when token is ready
  useEffect(() => {
    if (token && UID && CHANNEL_NAME && !joined) {
      initAgora();
    }

    // 🧹 Cleanup on unmount
    return () => {
      if (agoraEngine.current) {
        console.log("🧹 Leaving channel & releasing engine");
        agoraEngine.current.leaveChannel();
        agoraEngine.current.release();
        agoraEngine.current = null;
      }
    };
  }, [token, UID, CHANNEL_NAME]);

  // 🔊 Toggle between loudspeaker & earpiece
 useEffect(()=>{

    if (agoraEngine.current) {
      agoraEngine.current.setEnableSpeakerphone(!loudSpeaker);
    }   

 },[loudSpeaker])

  return (
   null
  );
};

export default Communication;
