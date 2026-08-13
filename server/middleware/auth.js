// import jwt from "jsonwebtoken";

// const auth = (req, res, next)=>{
//     const token = req.headers.authorization;

//     try {
//         jwt.verify(token, process.env.JWT_SECRET)
//         next();
//     } catch (error) {
//         res.json({success: false, message: "Invalid token"})
//     }
// }

// export default auth;

import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // console.log("AUTH HEADER:", authHeader);

        if (!authHeader) {
            return res.json({
                success: false,
                message: "No authorization header"
            });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        // console.log("TOKEN:", token);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // console.log("DECODED TOKEN:", decoded);

        next();

    } catch (error) {
        // console.log("JWT ERROR:", error.message);

        res.json({
            success: false,
            message: "Invalid token"
        });
    }
};

export default auth;