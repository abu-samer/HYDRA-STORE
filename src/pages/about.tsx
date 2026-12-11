import '../tailwindFile.css'
import AboutHeader from '../components/about_components/aboutHeader'
import AboutBenefits from '../components/about_components/aboutBenefits'
import AboutPrinciples from '../components/about_components/aboutPrinciples'
import AboutMaterials from '../components/about_components/aboutMaterials'

const About:any = () =>
{
    return(
        <main className="flex-grow">
            <section className="bg-gray-50 flex flex-col items-center py-6">
                <div className="flex flex-col p-5 max-w-4xl w-full items-center gap-3"> {/* main div */}
                    <AboutHeader></AboutHeader>
                    <AboutBenefits></AboutBenefits>
                    <div className="text-2xl font-bold w-full mt-5">Our Core Principles</div>
                    <AboutPrinciples></AboutPrinciples>
                    <AboutMaterials></AboutMaterials>
                </div>
            </section>
        </main>
    )
}

export default About;