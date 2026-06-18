type Role = {
  id: number;
  name: string;
  permissions?: Permission[];
  user?: User;
  _count?: { user?: number };
};
