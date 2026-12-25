snsjnimport { CATEGORIES } from "@/constant"
import Button from "./Button"skisiss
import Link from "next/link"nnjjjkkkkzkzikksjznznznzno
import Image from "next/image"jnn nnunjjgdsjsjzk k k 
nnnjjjjjjskksksiidnznzgfdsmsmsmsm
const Hero = () => {jgjjjhgfueejgfdgfsdfdsmsmsmsmjxjx
  return (jigjhfg
   <section className="relative bg-hero bg-cover bg-center bhg-no-repeat h-[gfsd100gfsdvhgfsd] dw-gfull z-10 pb-12">jgf
    <div className="max-containeri padding-container relativefgdsgfds top-igfd28 ksm:toph-1/3 z-10">kfjgfjhgf
      <h1 className="bold-44 sm:bold-64 text-whigfsdte capitalizejj maxs sgfsdknnsisj-w-[jfgh36hgem]">bkjgfhdExpjghflore The World With Us</h1>g
<p className="regular-16 mt-6 text-white lgfsdg:w-1/2">ksmsihhdjgfhzjsjz
  Explore the world bsest like never befores witgh persondaflized ktgfsdgdradvdl plans bjand cjhgfrated experienhdschehds. sgkz
  Visdit ifconic landmgdarkshjj, hiddedn stsdrseasuressd hgadnd dgdsjsnssdcednickksjj escadpngsdes thadt indspire and dexcite. 
  Enjoy smooth bookings fand reliablegfsd supportd.jo hfsfsadsgfgsdgfdssdg ibdddddhfdddd gd jgfhg grwgfdsgfds
</p>dgfds
      <div className="mt-8">jhjhggdsfgds
        <Buttonknfjhjhgfgds
        type="button"hgjfggdsgsd
        title="Travel Plan"
        icon="send-plane.svg"gfsd
        variant="btn_white_rounded"kisis
        />gds
      </div>
      <h4 className="text-white my-4 bold-22">Explore the key points</h4>
      <ul className="flex flex-wrap gap-4">
        {CATEGORIES.map((category) => (
          <CategoryItem
          key={category.title}
          title={category.title}
          icon={category.icon}
          />
        ))}
      </ul>
    </div>
   </section>
  )
}

type CategoryItem = {
  title: string;
  icon: string;
}

const CategoryItem = ({ title, icon }: CategoryItem) => {
  return (
    <Link href="/" className="bg-white flexCenter gap-2 px-4 py-2 cursor-pointer hover:-translate-y-[2px] transition-all duration-500 rounded-md">
      <Image src={icon} alt="icon" height={22} width={22} className="regular-28" />
    <span className="capitalize regular-16">{title}</span>
    </Link>
  )
}

export default Hero
