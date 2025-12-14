import urlSchema from "../models/shortUrl.model.js"

export const saveShortUrl = async (url, shortUrl, userId) => {
    try{
        const newUrl = new urlSchema({
            full_url: url,
            short_url: shortUrl
        })
        if(userId){
            newUrl.user_id = userId
        }
        await newUrl.save()
    }catch(err){
        if(err.code == 11000){
            throw new ConflictError("Short URL already exists")
        }
        throw new Error(err)
    }
}

export const getShortUrl = async (shortUrl) => {
    console.log(shortUrl);
    
    return urlSchema.findOneAndUpdate({short_url:shortUrl}, {$inc:{clicks:1}})
}