export const DBNAME = "lib-management-system";

const expiryRefreshToken = new Date(((Date.now() + 60 * 60 * 1000) * 24) + 7);

export const optionsRefresshToken = {
    httpsOnly: true,
    secure: true,
    expires: expiryRefreshToken
}


const accessTokenExpiry = new Date(((Date.now() + 60 * 60 * 1000) * 24) + 7);
export const optionsAccessToken = {
    httpsOnly: true,
    secure: true,
    expires: accessTokenExpiry 
}