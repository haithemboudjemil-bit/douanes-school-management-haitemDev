export function hasPermission(
  session: UserSession | null,
  permission: number
): boolean {
  if (!session) return false;

  const userPermissions = session.role?.permissions?.map((p) => p.id);
  return userPermissions?.includes(permission) || false;
}
