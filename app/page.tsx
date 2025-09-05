'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Carousel } from '@mantine/carousel';
import { Card, Image, Text, Title } from '@mantine/core';

import '@mantine/carousel/styles.css';

const DynamicCarousel = dynamic(() => import('@mantine/carousel').then((mod) => mod.Carousel), {
  ssr: false,
});
const CarouselSlide = dynamic(() => import('@mantine/carousel').then((mod) => mod.Carousel.Slide), {
  ssr: false,
});

export default function HomePage() {
  const carouselData = [
    {
      image: '1.png',
      title: '廣東長虹旅遊巴士有限公司',
      description: '本公司經營超過二十年旅遊車經驗',
    },
    {
      image: '6.jpg',
      title: '廣東長虹旅遊巴士有限公司',
      description: '對象包括：學校、工廠、寫字樓、政府各部門、社團組織，及各大小旅行社。',
    },
    {
      image: '8.jpg',
      title: '廣東長虹旅遊巴士有限公司',
      description: '請聯絡:(+852) 6444 8080 (蔡先生), 60817385 (陳先生)',
    },
    {
      image: '4.png',
      title: '廣東長虹旅遊巴士有限公司',
      description: '保證服務滿意，價格合理!',
    },
  ];

  const autoplayRef = React.useRef<NodeJS.Timeout | null>(null);
  const emblaRef = React.useRef<any>(null);

  const startAutoplay = () => {
    autoplayRef.current = setInterval(() => {
      if (emblaRef.current) {
        // Check if we're at the last slide
        if (emblaRef.current.canScrollNext()) {
          emblaRef.current.scrollNext();
        } else {
          // If at the end, instantly go back to the first slide
          emblaRef.current.scrollTo(0);
        }
      }
    }, 5000);
  };

  React.useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, []);

  return (
    <DynamicCarousel
      withIndicators
      withControls
      loop
      height={600}
      slideSize="100%"
      slidesToScroll={1}
      align="start"
      getEmblaApi={(embla) => (emblaRef.current = embla)}
      styles={{
        root: {
          width: '100%',
        },
        slide: {
          width: '100% !important',
          padding: '0 !important',
        },
        viewport: {
          overflow: 'hidden !important',
        },
        container: {
          gap: '0 !important',
        },
      }}
      onMouseEnter={() => clearInterval(autoplayRef.current as unknown as number)}
      onMouseLeave={() => startAutoplay()}
    >
      {carouselData.map((item, index) => (
        <CarouselSlide key={index}>
          <Card
            h="100%"
            shadow="sm"
            padding={0}
            radius="0"
            style={{
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Image
              src={item.image}
              height="100%"
              width="100%"
              alt={item.title}
              fit="cover"
              style={{ position: 'absolute' }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center',
                background: 'rgba(0, 0, 0, 0.4)',
              }}
            >
              <div>
                <Title
                  order={2}
                  style={{
                    color: 'white',
                    fontSize: '2.5rem',
                  }}
                >
                  {item.title}
                </Title>
                <Text size="xl" mt="md">
                  {item.description}
                </Text>
              </div>
            </div>
          </Card>
        </CarouselSlide>
      ))}
    </DynamicCarousel>
  );
}
