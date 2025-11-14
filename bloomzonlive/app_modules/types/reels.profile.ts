export interface ReelUserProfile {
  id: string;
  userId: string;
  fullName: string;
  pageName: string;
  status: "pending" | "active" | "inactive" | "banned" | "deactivated";
  profilePicture?: string;
  coverPhoto?: string;
  bio?: string;
  likesCount: number;
  followersCount: number;
  followingCount: number;
  businessLocation?: string;
  phone?: string;
  email: string;
  accountRegion?: string;
  password?: string;
  deactivationDate?: string| null;
  otherSocialAccounts?: string|Record<string, unknown>;
}
