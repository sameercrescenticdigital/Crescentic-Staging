import MiniForm from "@/app/components/mini-form/miniform";
import Link from "next/link";
import Image from "next/image";
import React from "react";

export default function BlogInnerRightSide() {
  return (
    <>

                <MiniForm />
                <div className="bg-[#f4f4f4] rounded-lg p-5 mt-5">
                  <h2 className="font-bold text-lg mb-3">Trending Posts</h2>
                  <Link
                    href="/blog/the-role-of-staff-augmentation-in-driving-growth"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/blog-main.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                        Will AI Replace SEO Content Writers in the Future...
                      </h5>
                    </div>
                  </Link>
                  <Link
                    href="/blog/magento-ecommerce-trends-to-watch-in-2024"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/card-img2.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                        Staying Ahead: Magento eCommerce Trends to Watch in
                        2024... Social...
                      </h5>
                    </div>
                  </Link>
                  <Link
                    href="/blog/why-monthly-website-maintenance-with-crescentic-is-essential"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/card-img3.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                        Why Monthly Website Maintenance with Crescentic is
                        Essential...
                      </h5>
                    </div>
                  </Link>
                  <Link
                    href="/blog/building-a-wordPress-website-using-ai-a-step-by-step-guide"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/card-img4.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                        Building a WordPress Website Using AI: A Step-by-Step
                        Guide...
                      </h5>
                    </div>
                  </Link>
                </div>
                <div
                  className="bg-[#f4f4f4] rounded-lg p-5 mt-5"
                  data-aos="fade-left"
                >
                  <h2 className="font-bold text-lg mb-3">Related Blogs</h2>
                  <Link
                    href="/blog/conversion-copywriting-fixing-checkout-microcopy-to-boost-sales"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/card-104.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                        Conversion Copywriting Fixing Checkout Microcopy...
                      </h5>
                    </div>
                  </Link>
                  <Link
                    href="/blog/high-impact-ecommerce-return-policy-turning-returns-to-sales!"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/card-103.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                       High-Impact Ecommerce Return Policy Turning Returns...
                      </h5>
                    </div>
                  </Link>
                  <Link
                    href="/blog/email-deliverability-secrets-to-boost-ecommerce-inboxing"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/card-102.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                        Email Deliverability Secrets to Boost Ecommerce...
                      </h5>
                    </div>
                  </Link>
                  <Link
                    href="/blog/affiliate-marketing-strategy-boost-roi-with-micro-influencers"
                    className="text-decoration-none"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src="/imgs/blog/card-101.png"
                        width={120}
                        height={120}
                        className="object-fit-cover rounded mb-3"
                        alt="Hero Image"
                      />
                      <h5 className="text-black text-lg">
                        Affiliate Marketing Strategy: Boost ROI with Micro...
                      </h5>
                    </div>
                  </Link>
                </div>
              </> 
  )

  }
