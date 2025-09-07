import woojung from '../assets/woojung.png';
import heowoon from '../assets/heowoon.png';
import youngseo from '../assets/youngseo.png';
import yelim from '../assets/yelim.png';
import jinhee from '../assets/jinhee.png';
import React from 'react';
import '../styles/MemberCard.css';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

import { FreeMode, Pagination } from 'swiper/modules';
const MemberCard = () => {
  return (
    <Swiper
      slidesPerView={2.7}
      spaceBetween={10}
      freeMode={true}
      pagination={{
        clickable: true,
      }}
      // modules={[FreeMode, Pagination]}
      className="mySwiper"
    >
      <SwiperSlide>
        <img src={woojung} alt="woojung-desc" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={heowoon} alt="woojung-desc" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={youngseo} alt="woojung-desc" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={yelim} alt="woojung-desc" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={jinhee} alt="woojung-desc" />{' '}
      </SwiperSlide>
    </Swiper>
  );
};

export default MemberCard;
