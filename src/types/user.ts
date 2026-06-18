type User = {
  id: number;
  username: string;
  password: string;
  firstname: string;
  lastname: string;
  status: string;
  role_id: number;
  role?: Role | null;
  refresh_token?: RefreshToken;
  _count?: {
    roles?: number;
  };
};
