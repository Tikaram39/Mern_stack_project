export const Role = {
    ADMIN: 'ADMIN',
    USER: 'USER',
}
export const only_user = [Role.USER]
export const only_admin = [Role.ADMIN]
export const all_admin_users = [...only_admin,...only_user]
export const Gender = {
    MALE: 'MALE',
    FEMALE: 'FEMALE',
    OTHERS: 'OTHERS'
}
export const payment_methods = {
    COD: 'COD',
    E_SEWA: 'E_SEWA',
    KHALTI: 'KHALTI'
}
export const order_status = {
    PENDING: 'PENDING',
    PROCESSING: 'PROCESSING',
    SHIPPED: 'SHIPPED',
    DELIVERED: 'DELIVERED',
    CANCELLED: 'CANCELLED'
}