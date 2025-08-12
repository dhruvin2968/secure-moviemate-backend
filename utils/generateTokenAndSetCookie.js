import jwt from "jsonwebtoken";
export const generateTokenAndSetCookie = (res, userId) => {
    const token = jwt.sign(
        { userId },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
        httpOnly: true,
        secure: isProduction ? true : false,
        sameSite: isProduction ? "None" : "None", // None required for cross-site
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return token;
};
