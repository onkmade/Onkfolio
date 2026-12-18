export default function Hero({ title, thatText, subTitle}){
    return(
        <main className="relative z-10 flex flex-col items-center justify-center gap-2 text-center md:static md:z-auto">
            <span
                className="relative z-0 text-5xl md:text-8xl text-center tracking-[0.035rem]"
            >
               <h1 className="font-instrument select-none">{title},</h1>
               <p className="italic font-instrument select-none">{thatText}</p>
            </span>
            <h3 className="relative z-0 w-60 md:w-90 select-none text-center space-y-1.5 font-inter text-muted-ink text-xm">
                {subTitle}
            </h3>
        </main>
    )
}