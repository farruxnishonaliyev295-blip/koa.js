const LoggerMiddleware =async (ctx, next) =>{
    const start= Date.now();

    try {
        await next();
        const diff = Date.now() - start;
        console.log(`<-: ${ctx.method}: ${ctx.url} ${ctx.status} - ${diff}ms`);
    } catch (error) {
        const diff = Date.now()-start;
        console.log(`ERROR: ${ctx.method}: ${ctx.url} ${ctx.status} - ${diff}ms`);
       throw error;
    };
};

module.exports ={
    LoggerMiddleware,
}