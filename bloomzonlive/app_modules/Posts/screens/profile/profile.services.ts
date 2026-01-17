import { api } from "bloomzonlive/configs/api";
import { PostProfile } from "../../types/post.types";
import { AxiosResponse } from "axios";
import { CommonUser,  } from "bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice";
import { user_avatar } from "../../demodata";

export default class PostProfileServices {

  static async getProfileByUserId(
    userId: string,
    user?:CommonUser
  ): Promise<PostProfile | null> {
    try {
      console.log("looking profile....")
      const { data } = await api.get(`/posts/profile/v1/${userId}`);
      console.log({data});
      return data;
    } catch (err: any|AxiosResponse) {
    if(err.response.data.message?.split(" ").join("_").toLowerCase()=="profile_not_found"){
      //create and return 
      console.log("creating new ... profile to return..",user)
  return  (await PostProfileServices.createProfile({
    user: userId,
    profilePic: user?.picture||user_avatar,
    publicName:user?.first_name + " "+user?.last_name,
      }))
    }
    else{
      console.log(err.response.data.message?.split(" ").join("_").toLowerCase())

    }
      return null;
    }
}

  static async getProfileByUid(
    uid: string
  ): Promise<PostProfile | null> {
    try {
      const { data } = await api.get(`/posts/profile/v1/${uid}`);
      return data;
    } catch (err: any) {
      // console.error("getProfileByUid error:", err);
      return null;
    }
  }

  static async createProfile(
    data: Partial<PostProfile>
  ): Promise<PostProfile | null> {
    try {
      const res = await api.post(`/posts/profile/v1/`, data);
      return res.data;
    } catch (err: any) {
       console.error("createProfile error:", err.response.data);
      return null;
    }
  }

  static async updateProfile(
    uid: string,
    data: Partial<PostProfile>
  ): Promise<PostProfile | null> {
    try {
      const res = await api.put(`/posts/profile/v1/${uid}`, data);
      return res.data;
    } catch (err: any) {
      // console.error("updateProfile error:", err);
      return null;
    }
  }
}
