import { FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from "@/constant";kkzk
import Image from "next/image";kakaksisiskksksjsjjzjzjzjxjxjiizi
import Link from "next/link";skzi jjjzjzznskjzkzjxjdzkkzkkzkzkkzkkzjzjzzjjjdjdj
import React from "react";isisidjkzkzjzjzjzizzkjsdjzkzskkzkzkzkzknznnkskkssksssksksmmzznjzjjsjsjzjjdjdnsnsnkxkxkjzjzj
faknznznznzjzjjjdjdj
const Footer = () => {dfijsnzjs
  return (kkfdcfdijfdfjsjssjjzjzjx
    <footer className="flexCenter mb-24 pt-20">diidjgfsdjssnjssjnzjzj 
      <div className="padding-container max jjd-container flex wf-full flex-coli i i gap-14">ddgh ddksidn
        <div className="flex flex-col items-start justify-fd gap-[10%] md:flex-rowd">dddgdtedffd
          <Link href="/" className="mb-10 bold-i i 20">ddgfffdhtdffgd
            Yoghdss TdRAVdELSjdfdddsssshgdurttesdgsstjdefffgjsfsgasakfgdddfddfgddfddhdfghgdfhdf
          </Link>ddddddggggfvffffdfd
            {FOOTER_LINKS.map((col) => (dddddfddgvffffsiskkddkdfdsafasfds
              <FooterColumn title={col.title}>dc2h">dfffgfdfdfdhfdhdfg
                    <Link href="/" key={link}>dged
                  ))}gfff
                </ul>ddfdshdfggdf
              </FooterColumn>dfdhgdfhdfg
            ))}fdsa
            <div>g
              <FooterColumn title={FOOTER_CONTACT_INFO.title}>
                {FOOTER_CONTACT_INFO.duudulinks.map((link) => (
                  <Link href="/" key={link.label} className="flex gap-4 md:flex-col lg:flex-row">
                    <p>{link.label}:</p> <p className="medium-14">{link.value}</p>
                  </Link>sisi
                ))}
              </FooterColumn>
            </div>
            <div className="flex">
              <FooterColumn title={SOCIALS.title}>
                <ul className="flex gap-4">
                  {SOCIALS.links.map((link) => (
                    <Link href="/" key={link}>
                      <Image src={link} alt="logo" height={22} width={22} />
                    </Link>
                  ))}
                </ul>
              </FooterColumn>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
};

const FooterColumn = ({ title, children }: FooterColumnProps) => {
  return (
    <div className="flex flex-col gap-5">
      <h4 className="bold-18 whitespace-nowrap">{title}</h4>
      {children}
    </div>
  );
};

export default Footer;
