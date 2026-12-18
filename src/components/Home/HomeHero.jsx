export default function Hero({ title, thatText, subTitle}){
    return(
        <main className="flex min-h-[calc(100svh-1rem)] flex-col gap-2 flex-1 items-center justify-center pb-16">
            <span
                className="text-5xl md:text-8xl text-center tracking-[0.035rem]"
            >
               <h1 className="font-instrument select-none">{title},</h1>
               <p className="italic font-instrument select-none">{thatText}</p>
            </span>
            <h3 className="w-60 md:w-90 select-none text-center space-y-1.5 font-inter text-muted-ink text-xm">
                {subTitle}
            </h3>
        </main>
    )
}