import { bloomzonlive_api } from "../../../../configs/api";

export default class AgoraRecorderControls {
  private channelName: string;
  private channelId: number;
  private token: string;
  private mode:string;
  private resourceId:string;
  private sid:string;
  private streamingId:string|number;
  constructor(channelName: string, channelId: number,streamingId:string|number,token:string) {
    this.channelName = channelName;
    this.channelId = 1;
    this.token = "";
    this.mode="";
    this.resourceId="";
    this.sid="";
    this.streamingId=streamingId
    this.token=token
  }

  // ---- Start Recording ----
  async start() {
    try {
      console.log("Data sent!");
      console.log({
        channel: this.channelName,
        uid: this.channelId,
        streamingId:this.streamingId,
        token: this.token

      });

      const res = await bloomzonlive_api.post("/live/recordings/start", {
        channel: this.channelName,
        uid: this.channelId,
        streamingId:this.streamingId,
        token: this.token

      });

      const data = res.data;
      // Save returned sid/resourceId for later stop/status calls if needed
      this.mode=data.mode;
      this.resourceId=data.resourceId;
      this.sid=data.sid;
      return {
        success: true,
        ...data,
      };
    } catch (err: any) {
      console.error("Start recording failed:", err?.response?.data || err.message);
      return { success: false, error: err?.response?.data || err.message };
    }
  }

  // ---- Query Status ----
  async status() {
    try {
      const res = await bloomzonlive_api.get(
        `/live/recordings/${this.channelName}/status`
      );
      return {
        success: true,
        ...res.data,
      };
    } catch (err: any) {
      console.error("Query status failed:", err?.response?.data || err.message);
      return { success: false, error: err?.response?.data || err.message };
    }
  }

  // ---- Stop Recording ----
  async stop() {
    if(!this.resourceId||!this.sid||!this.mode||!this.streamingId)return
    try {
      const data={
            mode:this.mode,
            resourceId:this.resourceId,
            sid:this.sid,
            streamingId:this.streamingId,
            uid:this.channelId
        }
        console.log('sent stop data:',data);
      const res = await bloomzonlive_api.post(
        `/live/recordings/${this.channelName}/stop`,data
      );
      return {
        success: true,
        ...res.data,
      };
    } catch (err: any) {
      console.error("Stop recording failed:", err?.response?.data || err.message);
      return { success: false, error: err?.response?.data || err.message };
    }
  }
}
