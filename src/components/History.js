import React, { useState } from 'react';
import '../styles/History.css';
import Modal from './Modal.js';

// 다른 이미지들도 import
import c1_1 from '../assets/c1_1.png';
import c1_2 from '../assets/c1_2.png';
import c1_wj from '../assets/c1_wj.png';
import c1_hw from '../assets/c1_hw.png';
import c1_ys from '../assets/c1_ys.png';
import c1_dw from '../assets/c1_dw.png';
import c1_yl from '../assets/c1_yl.png';
import c1_jh from '../assets/c1_jh.png';

import c2_1 from '../assets/c2_1.png';
import c2_2 from '../assets/c2_2.png';
import c2_wj from '../assets/c2_wj.png';
import c2_hw from '../assets/c2_hw.png';
import c2_ys from '../assets/c2_ys.png';
import c2_dw from '../assets/c2_dw.png';
import c2_yl from '../assets/c2_yl.png';
import c2_jh from '../assets/c2_jh.png';

import c3_1 from '../assets/c3_1.png';
import c3_2 from '../assets/c3_2.png';
import c3_wj from '../assets/c3_wj.png';
import c3_hw from '../assets/c3_hw.png';
import c3_ys from '../assets/c3_ys.png';
import c3_dw from '../assets/c3_dw.png';
import c3_yl from '../assets/c3_yl.png';
import c3_jh from '../assets/c3_jh.png';

import c4_1 from '../assets/c4_1.png';
import c4_2 from '../assets/c4_2.png';
import c4_wj_1 from '../assets/c4_wj_1.png';
import c4_hw_1 from '../assets/c4_hw_1.png';
import c4_ys_1 from '../assets/c4_ys_1.png';
import c4_dw_1 from '../assets/c4_dw_1.png';
import c4_yl_1 from '../assets/c4_yl_1.png';
import c4_jh_1 from '../assets/c4_jh_1.png';

import c5_1 from '../assets/c5_1.png';
import c5_2 from '../assets/c5_2.png';
import c5_wj_1 from '../assets/c5_wj_1.png';
import c5_hw_1 from '../assets/c5_hw_1.png';
import c5_ys_1 from '../assets/c5_ys_1.png';
import c5_dw_1 from '../assets/c5_dw_1.png';
import c5_yl_1 from '../assets/c5_yl_1.png';
import c5_jh_1 from '../assets/c5_jh_1.png';

import c6_1 from '../assets/c6_1.png';
import c7_1 from '../assets/c7_1.png';
import c8_1 from '../assets/c8_1.png';
import c9_1 from '../assets/c9_1.png';
import c10_1 from '../assets/c10_1.png';
import c11_1 from '../assets/c11_1.png';
import c12_1 from '../assets/c12_1.png';
import c13_1 from '../assets/c13_1.png';
import c14_1 from '../assets/c14_1.png';
import c15_1 from '../assets/c15_1.png';

const History = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]); // 모달에 표시할 이미지 상태

  // 각 호에 대한 데이터 배열
  const historyData = [
    {
      number: 1,
      title: '<풋>',
      images: [c1_1, c1_2, c1_wj, c1_hw, c1_ys, c1_dw, c1_yl, c1_jh],
    },
    {
      number: 2,
      title: '<꽃다발>',
      images: [c1_1, c2_2, c2_wj, c2_hw, c2_ys, c2_yl, c2_jh],
    },
    {
      number: 3,
      title: '<거짓말>',
      images: [c1_1, c3_2, c3_wj, c3_hw, c3_ys, c3_yl, c3_jh],
    },
    {
      number: 4,
      title: '<풋>',
      images: [c1_1, c4_2, c4_wj_1, c4_hw_1, c4_ys_1, c4_yl_1, c4_jh_1],
    },
    {
      number: 5,
      title: '<풋>',
      images: [c1_1, c5_2, c5_wj_1, c5_hw_1, c5_ys_1, c5_dw_1, c5_yl_1, c5_jh_1],
    },
    {
      number: 6,
      title: '<풋>',
      images: [c6_1],
    },
    {
      number: 7,
      title: '<풋>',
      images: [c7_1],
    },
    {
      number: 8,
      title: '<풋>',
      images: [c8_1],
    },
    {
      number: 9,
      title: '<풋>',
      images: [c9_1],
    },
    {
      number: 10,
      title: '<풋>',
      images: [c10_1],
    },
    {
      number: 11,
      title: '<풋>',
      images: [c11_1],
    },
    {
      number: 12,
      title: '<풋>',
      images: [c12_1],
    },
    {
      number: 13,
      title: '<풋>',
      images: [c13_1],
    },
    {
      number: 14,
      title: '<풋>',
      images: [c14_1],
    },
    {
      number: 15,
      title: '<풋>',
      images: [c15_1],
    },
  ];

  // 버튼 클릭 시 모달을 열고 해당 호의 이미지를 설정하는 함수
  const openModal = (images) => {
    setModalImages(images);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="main-text centered">지난 이야기를 만나보세요.</div>
      <div className="sub-text centered">
        2023년 2월부터 발행된 글이 차곡차곡 쌓이고 있습니다 <br />
        매월 주제를 선정하여 글을 쓰고 있습니다.
      </div>
      <div className="container">
        {historyData.map((item, index) => (
          <div className="item" key={item.number}>
            <div className="front">
              <img src={item.images[0]} alt={`cover${item.number}`} />
            </div>
            <div className="left-side">{/* <h2>{item.number}호</h2> */}</div>
            {/* <button className="modal-open-btn" onClick={() => openModal(item.images)}></button> */}
          </div>
        ))}
      </div>

      {/* 모달을 여는 부분 */}
      {isModalOpen && <Modal images={modalImages} isOpen={isModalOpen} onClose={() => setModalOpen(false)} />}
    </div>
  );
};

export default History;
