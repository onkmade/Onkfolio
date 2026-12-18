export default function Grid(){
    return(
        <div className="flex flex-col gap-1">
            <span className="text-center mb-3">Scroll ↓</span>
            <section className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]">
                <Card>Projects</Card>
                <Card>Skills</Card>
                <Card>About-Me</Card>
                <Card>Contact</Card>
            </section>
        </div>
    )
}

function Card({children}){
    return(
        <article className="w-full bg-surface p-1 rounded-sm h-40">
            {children}
        </article>
    )
}