import { Header } from "../components/Home/HomeHeader"
import Hero from "../components/Home/HomeHero";
import Grid from "../components/Home/HomeGrid";

export default function Home(){
    const navlinks = [
        { id: 1, name: 'Info'},
        { id: 2, name: 'Contact'}
    ];
    
    return(
        <div className="flex flex-1 min-h-[calc(100svh-0.5rem)] flex-col gap-1">
            <Header 
                brandName={"Baka"}
                navLists={navlinks}
            />

            <Hero 
                title={'Things I Build'}
                thatText={'Collected'}
                subTitle={'Full-stack developer crafting fast, thoughtful web experiences.'}
            />

            <Grid />
        </div>
    )
}