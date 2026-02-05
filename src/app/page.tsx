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
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

export default function ExampleComponentDemo() {
  return (
    <WarpBackground className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md sm:max-w-lg"
      >
        <Card className="rounded-md shadow-lg">
          <CardContent className="flex flex-col gap-6 p-6 text-center">
            {/* Title */}
            <CardTitle>
              <h1 className="flex items-center justify-center gap-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/70">
                Join Our Telegram
                Community
              </h1>
            </CardTitle>

            {/* Points */}
            <CardDescription >
              <Badge className="rounded-full mb-4 py-1 border-border" variant="secondary">
                <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
                  {[
                    "/avatar-1.png",
                    "/avatar-2.png",
                    "/avatar-3.png",
                  ].map((avatar, index) => (
                    <Avatar key={index}>
                      <AvatarImage src={avatar} alt={"user"} />
                      <AvatarFallback >U</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <span className="ml-2 text-sm font-medium">
                  Joined by <span className="font-semibold">+ 35,237 others</span>
                </span>
              </Badge>

              <ul className="space-y-3 text-sm sm:text-base text-muted-foreground text-left">
                {[
                  "Product updates & early feature drops",
                  "Dev discussions & architecture breakdowns",
                  "Exclusive resources & tools",
                  "Direct access to the core team",
                ].map((text, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                  >
                    • {text}
                  </motion.li>
                ))}
              </ul>
            </CardDescription>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/" target="_blank">
                <Button className="w-full">Join Now</Button>
              </Link>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </WarpBackground>
  );
}
 
  
 
  
 
  
    
  
 
  

    
 
      
 
        

        
  
        
  
        
    
      
        
        
        
          
          
          
 
  
 
  
 
  
    
  
 
  

    
 
      
 
        

        
  
        
  
        
    
      
        
        
        
          
          
          
