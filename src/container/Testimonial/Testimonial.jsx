import React, { useEffect, useState } from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

import { AppWrap, MotionWrap } from '../../wrapper';
import { urlFor, client } from '../../client';
import './Testimonial.scss';


const Testimonial = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

   useEffect(() => {
      const query = '*[_type == "testimonials"]';

      client.fetch(query)
        .then((data) => {

          setTestimonials(data);
        })
   }, [])

  const handleClick = (index) => {
    setCurrentIndex(index);
  }

  const test = testimonials[currentIndex];

  return (
    <>
      {testimonials.length && (
        <>
          {console.log('testimonials', testimonials)}
          <div className='app__testimonial-item app__flex'>
            <img src={urlFor(test.imageUrl)} alt='testimonials' />
            <div className='app__testimonial-content'>
              <p > {test.feedback}</p>
              <div>
                <h4 className='bold-text'>{ test.name}</h4>
                <h5 className='p-text'>{ test.company}</h5>
              </div>
            </div>
          </div>
          <div className='app__testimonial-btns app__flex'>
            <div className='app__flex' onClick={() => handleClick(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)}>
              <HiChevronLeft />
            </div>

            <div className='app__flex' onClick={() => handleClick(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1)}>
              <HiChevronRight />
            </div>
          </div>
        </>
      )}

    </>
  )
}

export default AppWrap(
  MotionWrap(Testimonial, 'app__testimonial'),
  'testimonials', "app__primarybg"
);