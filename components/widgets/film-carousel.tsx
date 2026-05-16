"use client";
import React, { useRef, useState } from "react";
import { FreeMode, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Movie } from "@/shared/interfaces/tmdb-interfaces";
import FilmCard from "../features/film-card";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function FilmCarousel({
	movies,
	headerText,
}: Readonly<{ movies: Movie[]; headerText: string }>) {
	return (
		<div className="w-screen flex items-center flex-col justify-center">
			<h2 className="text-2xl font-bold mb-4">{headerText}</h2>
			<div className="relative w-screen h-75">
				<Swiper
					modules={[Navigation, Pagination, FreeMode]}
					spaceBetween={15}
					freeMode={true}
					slidesPerGroup={4}
					slidesPerView={2}
					breakpoints={{
						640: {
							slidesPerView: 3,
							spaceBetween: 15,
						},
						1024: {
							slidesPerView: 5,
							spaceBetween: 25,
						},
						1440: {
							slidesPerView: 7,
							spaceBetween: 30,
						},
					}}
					navigation
					pagination={{ clickable: true }}
					onSwiper={(swiper) => console.log(swiper)}
					onSlideChange={() => console.log("slide change")}
					className="mySwiper"
				>
					{movies.map((movie) => {
						if (!movie.poster_path) return null;
						return (
							<SwiperSlide className="flex! justify-center items-center" key={movie.id}>
								<FilmCard movie={movie} />
							</SwiperSlide>
						);
					})}
				</Swiper>
			</div>
		</div>
	);
}
