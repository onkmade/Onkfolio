export default function Grid(){
    return(
        <section className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]">
            <Card>Projects</Card>
            <Card>Skills</Card>
            <Card>About-Me</Card>
            <Card>Contact</Card>
        </section>
    )
}

function Card({children}){
    return(
        <article className="w-full bg-surface p-1 rounded-sm h-40">
            {children}
        </article>
    )
}