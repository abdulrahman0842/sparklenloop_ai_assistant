export const sendResponse = (
    res,
    {
        success,
        status,
        data = null,
        message = null,
        httpStatus = 200
    }
) => {
    return res.status(httpStatus).json({
        success,
        status,
        data,
        message
    });
};