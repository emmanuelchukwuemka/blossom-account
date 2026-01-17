import { api } from "bloomzonlive/configs/api";
import { Post } from "../../types/post.types";
import { AxiosResponse } from "axios";
import { CommonUser,  } from "bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice";

export default class PostServices {

  static async getPostByUserId(
    userId: string,
  ): Promise<Post[] | null> {
    try {
      const { data:{data} } = await api.get(`/posts/${userId}/user`);
      return data?.reverse();
    } catch (err: any|AxiosResponse) {
        console.log(err.response.data);
      return []
    }
}
  static async getAll(
  ): Promise<Post[] | null> {
    try {
      const { data:{data} } = await api.get(`/posts/all`);
      return data?.reverse();
    } catch (err: any|AxiosResponse) {
        console.log(err.response.data);
      return []
    }
}


  static async createPost(
    data: Partial<Post>
  ): Promise<Post | null> {
    try {
      const res = await api.post(`/posts/`, data);
      return res.data;
    } catch (err: any) {
       console.error("createProfile error:", err.response.data);
      return null;
    }
  }

  static async updatePost(
    uid: string,
    data: Partial<Post>
  ): Promise<Post | null> {
    try {
      const res = await api.put(`/posts/${uid}`, data);
      return res.data;
    } catch (err: any) {
       console.error("updateProfile error:", err.response.data);
      return null;
    }
  }
  static async deletePost(
    id:string
  ):Promise<boolean>{
    try{
        const res=await api.delete("/posts/"+id);
        console.log(res.data);
        if(res.status===200 || res.status==201){
            return true
        }
        else{
            return false;
        }
    }
    catch(err:any){
        console.log(err.response.data);

        return false;
    }
    finally{

    }
  }
}
