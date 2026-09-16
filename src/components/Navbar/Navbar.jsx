import React, { useState } from 'react'
import './Navbar.scss';
import { HiMenuAlt4, HiX, HiSun, HiMoon } from 'react-icons/hi';
import { HiChevronDown } from 'react-icons/hi2';
import {motion} from 'framer-motion'
import { useToggle } from '../../context/ToggleProvider';
import { blogPosts } from '../../container/Blog/blogPosts';

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const { isOn, toggle: toggleLight} = useToggle()
  const logoSrc = isOn ? '/solextech_black.png' : '/solextech_white.png';
  const links = ['home', 'about', 'work', 'skills', 'blog', 'contact'];

  return (
    <nav className={isOn ? 'app__navbar light': 'app__navbar dark'}>
      <div className='app__navbar-logo'>
        <img src={logoSrc} alt='Solextech logo' />
      </div>
      <ul className='app__navbar-links'>
        {links.map((item) => (
          <li className={`app__flex p-text ${item === 'blog' ? 'app__navbar-blog-link' : ''}`} key={`link-${item}`}>
            <div> </div>
            <a href={`/#${item}`} className={item === 'blog' ? 'app__navbar-blog-trigger' : ''}>
              {item}
              {item === 'blog' && <HiChevronDown aria-hidden="true" />}
            </a>
            {item === 'blog' && (
              <ul className='app__navbar-blog-dropdown'>
                {blogPosts.map((post) => (
                  <li key={post.slug}>
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <div className='app__navbar-right'>
        <div className='app__navbar-light'>
          {isOn ?
            <HiSun onClick={toggleLight} />
            :
            <HiMoon onClick={toggleLight} />
        }
        </div>

        <div className='app__navbar-menu'>
          <HiMenuAlt4 onClick={() => setToggle(true)} />
          {
            toggle && (
              <motion.div
                whileInView={{ x: [300, 0] }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
              >
                <HiX onClick={() => setToggle(false)} />
                <ul>
                  {links.map((item) => (
                    <li key={item} className={item === 'blog' ? 'app__navbar-mobile-blog' : ''}>
                      <a href={`/#${item}`} onClick={() => setToggle(false)}>{item}</a>
                      {item === 'blog' && (
                        <ul>
                          {blogPosts.map((post) => (
                            <li key={post.slug}>
                              <a href={`/blog/${post.slug}`} onClick={() => setToggle(false)}>{post.title}</a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          }
        </div>
      </div>
    </nav>
  )
}

export default Navbar