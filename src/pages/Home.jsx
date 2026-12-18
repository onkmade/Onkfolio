import { Header } from "../components/Home/HomeHeader"
import Hero from "../components/Home/HomeHero";
import Grid from "../components/Home/HomeGrid";

export default function Home(){
    const navlinks = [
        { id: 1, name: 'Info'},
        { id: 2, name: 'Contact'}
    ];
    
    return(
        <div className="flex min-h-[calc(100svh-0.5rem)] flex-1 flex-col gap-1">
            <Header 
                brandName={"Baka"}
                navLists={navlinks}
            />

            <section className="relative isolate flex min-h-[calc(100svh-6rem)] flex-1 items-center justify-center overflow-hidden">
                <Grid />
                <Hero
                    title={'Things I Build'}
                    thatText={'Collected'}
                    subTitle={'Full-stack developer crafting fast, thoughtful web experiences.'}
                />
            </section>
        </div>
    )
}