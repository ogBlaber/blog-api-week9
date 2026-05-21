const Joi = require ('joi');
const ArticleModel = require ('../models/article.model.js')

const postArticle = async (req,res,next) => {
    const articleSchema = Joi.object({
        title: Joi.string().min(3).required(),
        subtitle: Joi.string().min(3).required(),
        part: Joi.number().min(1).default(1),
        content: Joi.string().min(20).required(),
        author: Joi.string().optional().default("Guest Author"),
        description: Joi.string().min(5).required()
    });

    const {error,value} = articleSchema.validate(req.body);
    if (error) {
        return res.status(400).json('Please provide article Title and Content');
    }

    try {
        const {title, subtitle, part, content, author, description} = value;
        const newArticle = new ArticleModel ({
            title,
            subtitle,
            part,
            content,
            author,
            description
        });

        await newArticle.save();
        return res.status(201). json({
            message: "Article Created",
            data: newArticle
        })
    } catch (error) {
        console.error(error),
        next(error); 
    }
};

const getAllArticles = async (req,res,next) => {
    const {limit = 10, page = 1} = req.query;
    const skip = (page - 1) * limit;

    try {
        const articles = await ArticleModel.find({});

        return res.status(200).json({
            message: "All Articles Fetched",
            data: articles
        })
    } catch (error) {
        console.error(error)
        next(error);
    }
};

const getArticleById = async (req,res,next) => {
    try {
        const article = await ArticleModel.findById(req.params.id)

        if (!article) {
            return res.status(404).json({
                message: `Article with ${req.params.id} not found`
            });
        }
        return res.status(200).json({
            message: `Article ${req.params.id} Found.`,
            data: article
        });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

const updateArticleById = async (req,res,next) => {
    try {
        const updatedArticle = await ArticleModel.findByIdAndUpdate(req.params.id, {
        ...req.body
    },
    {
        new: true,
        runValidators: true,
    }
    );

    if(!updatedArticle) {
        return res.status(404).json({
            message: "Article Not Found",
        });
    }
    return res.status(200).json({
        message: "Article Updated",
        data: updatedArticle
    });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

const deleteArticleById = async (req,res,next) => {
   try {
     const article = await ArticleModel.findByIdAndDelete(req.params.id)

    if (!article) {
        return res.status(404).json({
            message: "Article Not Found"
        });
    }

    return res.status(204).json({
        message: `Article ${req.params.id} Successfully Deleted.`
    });
   } catch (error) {
        next(NativeError);
   }
};

module.exports = {
    postArticle,
    getAllArticles,
    getArticleById,
    updateArticleById,
    deleteArticleById
}