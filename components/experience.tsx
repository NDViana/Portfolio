"use client"

import { experience } from "@/lib/data";
import SectionHeading from "@/components/section-heading";
import {useInView} from "react-intersection-observer";
import {useActiveSectionContext} from "@/context/active-section-context";
import {useEffect} from "react";
import { motion } from "framer-motion";

export default function Experience() {
    const{ref, inView} = useInView();
    const { setActive, timeOfLastClick } = useActiveSectionContext();

    useEffect(() => {
        if (inView && Date.now() - timeOfLastClick > 1000) {
            setActive("Experience");
        }
    }, [inView, setActive, timeOfLastClick]);
    return (
        <motion.section ref = {ref} className="relative py-20 scroll-mt-12" id="experience"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>

            <SectionHeading >
                <div className="text-center">My experience</div>
            </SectionHeading>
            <div className="relative mx-auto max-w-5xl">
                {/* Vertical center line */}
                <div className="absolute left-4 sm:left-1/2 top-0 h-full w-[2px] bg-gray-300 -translate-x-1/2" />

                <div className="space-y-20 mt-10">
                    {experience.map((item, index) => {
                        const Icon = item.icon;
                        const isLeft = index % 2 === 0;

                        return (
                            <div
                                key={index}
                                className="relative flex w-full justify-between items-start pl-12 sm:pl-0"
                            >
                                {/* Left side */}
                                <div className={`${isLeft ? "flex justify-end w-full sm:w-5/12" : "hidden sm:block sm:w-5/12"}`}>
                                    {isLeft && (
                                        <div className="text-left sm:text-right">
                                            <div className="text-sm text-gray-500 mb-1">{item.year}</div>
                                            <div className="bg-gray-100 p-4 rounded-lg shadow hover:shadow-md transition w-full">
                                                <h3 className="text-lg font-semibold">{item.title}</h3>
                                                <p className="text-sm text-gray-600">{item.location}</p>
                                                <p className="mt-2 text-sm text-gray-700">{item.description}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Icon in center */}
                                <div className="z-10 flex items-center justify-center w-8 h-8 bg-white border-2 border-gray-300 rounded-full shadow absolute left-0 sm:static sm:mx-3">
                                    <Icon className="w-4 h-4 text-gray-600" />
                                </div>

                                {/* Right side */}
                                <div className={`${!isLeft ? "flex justify-start w-full sm:w-5/12" : "hidden sm:block sm:w-5/12"}`}>
                                    {!isLeft && (
                                        <div>
                                            <div className="text-sm text-gray-500 mb-1">{item.year}</div>
                                            <div className="bg-gray-100 p-4 rounded-lg shadow hover:shadow-md transition w-full">
                                                <h3 className="text-lg font-semibold">{item.title}</h3>
                                                <p className="text-sm text-gray-600">{item.location}</p>
                                                <p className="mt-2 text-sm text-gray-700">{item.description}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </motion.section>
    );
}
