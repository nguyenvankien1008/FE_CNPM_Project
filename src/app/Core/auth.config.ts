import { AuthConfig } from "angular-oauth2-oidc";

export const authConfig:AuthConfig={
issuer:'http://localhost:8095', /// hoặc Google
redirectUri:window.location.origin +'/login/oauth2/code/angular',
clientId:'client',
responseType:'code',
scope:'openid read',
requireHttps:false,
showDebugInformation: true,
 strictDiscoveryDocumentValidation: false
};
