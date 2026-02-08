// Web fallback implementation for Agora SDK
// This provides a mock interface that prevents import errors on web

export interface WebIRtcEngine {
  initialize: (config: { appId: string; channelProfile: number }) => void;
  registerEventHandler: (handlers: {
    onJoinChannelSuccess?: () => void;
    onUserJoined?: (uid: number, elapsed: number) => void;
    onError?: (error: number, message: string) => void;
    onUserOffline?: (uid: number, reason: number) => void;
  }) => void;
  setClientRole: (role: number, options?: any) => void;
  enableVideo: () => void;
  enableAudio: () => void;
  joinChannel: (token: string, channelName: string, uid: number, options: any) => void;
  startPreview: () => void;
  leaveChannel: () => void;
  release: () => void;
  muteLocalAudioStream: (muted: boolean) => void;
  muteLocalVideoStream: (muted: boolean) => void;
}

export const createAgoraRtcEngine = (): WebIRtcEngine => {
  const handlers: any = {};
  
  return {
    initialize: (config) => {
      console.warn('Agora SDK not available on web platform - using mock implementation');
      console.log('Initialize config:', config);
    },
    registerEventHandler: (eventHandlers) => {
      Object.assign(handlers, eventHandlers);
      console.warn('Agora SDK not available on web platform - event handlers registered for mock');
    },
    setClientRole: (role, options) => {
      console.warn('Agora SDK not available on web platform - mock setClientRole called');
      if (handlers.onJoinChannelSuccess) {
        // Simulate successful join after a short delay
        setTimeout(() => {
          handlers.onJoinChannelSuccess();
        }, 100);
      }
    },
    enableVideo: () => {
      console.warn('Agora SDK not available on web platform - mock enableVideo called');
    },
    enableAudio: () => {
      console.warn('Agora SDK not available on web platform - mock enableAudio called');
    },
    joinChannel: (token, channelName, uid, options) => {
      console.warn('Agora SDK not available on web platform - mock joinChannel called');
      console.log('Join channel params:', { token, channelName, uid, options });
      
      // Simulate user joined event
      if (handlers.onUserJoined) {
        setTimeout(() => {
          handlers.onUserJoined(uid, 0);
        }, 200);
      }
    },
    startPreview: () => {
      console.warn('Agora SDK not available on web platform - mock startPreview called');
    },
    leaveChannel: () => {
      console.warn('Agora SDK not available on web platform - mock leaveChannel called');
    },
    release: () => {
      console.warn('Agora SDK not available on web platform - mock release called');
    },
    muteLocalAudioStream: (muted) => {
      console.warn(`Agora SDK not available on web platform - mock muteLocalAudioStream called: ${muted}`);
    },
    muteLocalVideoStream: (muted) => {
      console.warn(`Agora SDK not available on web platform - mock muteLocalVideoStream called: ${muted}`);
    },
  };
};

export const ChannelProfileType = {
  ChannelProfileCommunication: 0,
  ChannelProfileLiveBroadcasting: 1,
  ChannelProfileGame: 2,
  ChannelProfileCloudGame: 3,
};

export const ClientRoleType = {
  ClientRoleBroadcaster: 1,
  ClientRoleAudience: 2,
};

// Mock IRtcEngine type for TypeScript compatibility
export type IRtcEngine = WebIRtcEngine;

// Mock createAgoraRtcEngine type for TypeScript compatibility
export type createAgoraRtcEngine = () => WebIRtcEngine;

// Mock RtcSurfaceView component for web
export const RtcSurfaceView = ({ style, canvas }: { style?: any; canvas?: { uid: number } }) => {
  return null; // Return null for web platform
};

// Export all exports to match react-native-agora interface
export default {
  createAgoraRtcEngine,
  ChannelProfileType,
  ClientRoleType,
  RtcSurfaceView,
};
