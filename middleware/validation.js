const {body,validationResult}= require("express-validator");

const validateBook =[
    body("title")
    .trim()
    .notEmpty()
    .withMessage("Book title is required.")
    .isLength({min:3})
    .withMessage("Title must contain atleast 3 characters."),

    body("author")
    .trim()
    .notEmpty()
    .withMessage("Author name is require"),

    body("description")
    .optional()
    .isLength({max:500})
    .withMessage("Description cannot exceed 500 character."),

    body("published_date")
         .optional()
         .isISO8601()
         .withMessage("Invalid date format."),

         (req,res,next)=>{
            const errors = validationResult(req);
            if(!errors.isEmpty()){
                return res.status(400).json({
                    succes:false,
                    errors: errors.array()
                });
            }
            next();
         }
];

module.exports ={
    validateBook
};
