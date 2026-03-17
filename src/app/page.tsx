

"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { WarpBackground } from "@/components/ui/warp-background";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Cover } from "@/components/ui/cover";

const href = "https://t.me/+VOibJkKgcRxkYjc6";

export default function ExampleComponentDemo() {
  if(false){
  return (
    <WarpBackground className="min-h-screen flex items-center justify-center px-3 bg-gradient-to-b from-[#5173c9] to-[#1b40ae]">
      <div className="-mt-10 w-full max-w-sm sm:max-w-md">
        <Card className="rounded-xl shadow-xl border">
          <CardContent className="flex flex-col gap-6 p-5 text-center">

            {/* Top Image */}
            <div className="flex justify-center">
              <Image
                src="/tg-logo.jpg"
                width={110}
                height={110}
                alt="Telegram"
                className="rounded-full shadow-md"
              />
            </div>

            {/* Heading */}
            <CardTitle className="">
              <Cover className="text-3xl sm:text-3xl font-extrabold leading-tight text-transparent bg-clip-text  bg-gradient-to-b from-[#5173c9] via-[#1b40ae] to-blue-950  0 g oup-hover:text-white  transition-all duration-300">
                <h1 className="">
                  BADSHAH ANALYTICS
                </h1>
              </Cover>
            </CardTitle>

            <p className="text-sm sm:text-base text-muted-foreground font-medium">
              Real Growth, Real Value, Zero Bakwas
            </p>

            {/* Join Now Button - 1 */}
            <Link href={href} target="_blank">
              <Button className="w-full h-12 rounded-full  text-base font-bold bg-gradient-to-b from-[#5173c9] to-[#1b40ae] shadow-lg">
                Join Now on Telegram
              </Button>
            </Link>

            {/* Social Proof */}
            <CardDescription>
              <Badge
                className="rounded-full mb-4 py-1 border-border flex items-center justify-center"
                variant="secondary"
              >
                <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2">
                  {["/avatar-1.png", "/avatar-2.png", "/avatar-3.png"].map(
                    (avatar, index) => (
                      <Avatar key={index}>
                        <AvatarImage src={avatar} alt="user" />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                    )
                  )}
                </div>
                <span className="ml-2 text-xs sm:text-sm font-medium">
                  Already joined by <span className="font-semibold">35,000+</span>
                </span>
              </Badge>

              <div className="text-sm sm:text-base font-semibold text-foreground/90 leading-relaxed px-2">
                <p>
                  “एक बात ज्वाइन करके देखलो — जो बोला नहीं हुआ तो कभी भी ग्रुप लीव कर देना.
                  <br />
                  <span className="font-bold text-primary">
                  </span>”
                  100% बादशाह की जुबान है 💯
                </p>
              </div>
            </CardDescription>

            {/* Join Now Button - 2 */}


            {/* Trust Line */}
            <ul className="space-y-3 text-sm sm:text-base text-muted-foreground text-left">
              {[
                "🔥 Daily tips & real-world hacks",
                "🚀 exclusive design, strategy & rapid growth",
                "💎 Exclusive resources jo kahin aur nahi milenge",
                "🤝 Direct community access – no fake hype",
              ].map((text, i) => (
                <li key={i}>• {text}</li>
              ))}
            </ul>
            <Link href={href} target="_blank">
              <Button className="rounded-full bg-gradient-to-b from-[#5173c9] to-[#1b40ae] ">
                Seats Kam Hain - Jaldi Karo!
              </Button>
            </Link>

          </CardContent>
        </Card>
      </div>
    </WarpBackground>
  );}
  else return <> hi </>
}
