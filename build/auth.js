import { jwtVerify, createRemoteJWKSet } from "jose";
const JWKS = createRemoteJWKSet(new URL("https://<subdomain>.authkit.app/oauth2/jwks"));
const WWW_AUTHENTICATE_HEADER = [
    'Bearer error="unauthorized"',
    'error_description="Authorization needed"',
    `resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource"`,
].join(", ");
export const bearerTokenMiddleware = async (req, res, next) => {
    const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
    if (!token) {
        return res
            .set("WWW-Authenticate", WWW_AUTHENTICATE_HEADER)
            .status(401)
            .json({ error: "No token provided." });
    }
    try {
        const { payload } = await jwtVerify(token, JWKS, {
            issuer: "https://<subdomain>.authkit.app",
        });
        // Use access token claims to populate request context.
        // i.e. `req.userId = payload.sub;`
        next();
    }
    catch (err) {
        return res
            .set("WWW-Authenticate", WWW_AUTHENTICATE_HEADER)
            .status(401)
            .json({ error: "Invalid bearer token." });
    }
};
