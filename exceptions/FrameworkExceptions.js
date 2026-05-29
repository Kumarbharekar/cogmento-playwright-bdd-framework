class FrameworkException extends Error
{
    constructor(message)
    {
        super(message);        
    }
}


module.exports = {FrameworkException};