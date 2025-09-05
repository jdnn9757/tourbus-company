'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { IconMail, IconMapPin, IconPhone } from '@tabler/icons-react';
import { Box, Button, Container, Grid, Image, Modal, SimpleGrid, Space, Text } from '@mantine/core';

export default function BottomBar() {
  const router = useRouter();
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    setShouldRender(true);
  }, []);

  if (!shouldRender) {
    return (
      <Box
        py="xl"
        px={{ base: 'md', sm: 'lg', md: 'xl' }}
        style={{
          backgroundColor: '#e5e8e8',
          position: 'fixed',
          height: '300px',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
        }}
      >
        <StaticContent />
      </Box>
    );
  }

  return <ClientBottomBar />;
}

function ClientBottomBar() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const [opened, setOpened] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleImageClick = (src: string) => {
    setSelectedImage(src);
    setOpened(true);
  };

  return (
    <>
      <Box
        py="xl"
        px={{ base: 'md', sm: 'lg', md: 'xl' }}
        style={{
          backgroundColor: '#a8adad',
          height: isMobile ? '80vh' : '300px',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
        }}
      >
        <Content onImageClick={handleImageClick} />
      </Box>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        size="auto"
        centered
        padding="md"
        withCloseButton
        overlayProps={{ blur: 3 }}
        zIndex={2000}
        styles={{
          inner: {
            position: 'fixed',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          },
          content: {
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
          },
          body: {
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
          },
        }}
      >
        <Image
          src={selectedImage}
          alt="Enlarged view"
          fit="contain"
          style={{
            maxHeight: '80vh',
            maxWidth: '100%',
            objectFit: 'contain',
          }}
        />
      </Modal>
    </>
  );
}

function StaticContent() {
  return (
    <Container size="xl" h="100%">
      <Grid
        gutter="xs"
        align="flex-start"
        justify="space-between"
        h="100%"
        columns={12}
        grow
      ></Grid>
    </Container>
  );
}

interface ContentProps {
  onImageClick: (src: string) => void;
}

function Content({ onImageClick }: ContentProps) {
  const router = useRouter();
  return (
    <Container size="xl" h="100%">
      <Grid gutter="xs" align="flex-start" justify="space-between" h="100%" columns={12} grow>
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <Box h="100%" display="flex" style={{ flexDirection: 'column' }}>
            <Text size="xl" fw={700} c="black">
              關於我們
            </Text>
            <Space h="xs" />
            <Text size="md" fw={500} c="black" style={{ wordBreak: 'break-word' }}>
              本公司經營超過二十年旅遊車經驗，信譽超卓，價錢合理，服務優質。
              對象包括：學校、工廠、寫字樓、政府各部門、社團組織，及各大小旅行社。
            </Text>
            <Space h="sm" />
            <Button
              variant="filled"
              color="gray"
              size="xs"
              styles={{
                root: {
                  width: 'fit-content',
                  padding: '0 10px',
                },
              }}
              onClick={() => router.push('/About')}
            >
              更多
            </Button>
          </Box>
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 4 }}>
          <Box h="100%" display="flex" style={{ flexDirection: 'column' }}>
            <Text size="xl" fw={700} c="black">
              聯絡資料
            </Text>
            <Space h="xs" />
            <Box mb="sm" style={{ display: 'flex', alignItems: 'center' }}>
              <IconPhone size={20} style={{ marginRight: 10, color: '	#FFFFFF' }} />
              <Text>(+852) 6444 8080 (蔡先生), 60817385 (陳先生) </Text>
            </Box>
            <Box mb="sm" style={{ display: 'flex', alignItems: 'center' }}>
              <IconMail size={20} style={{ marginRight: 10, color: '	#FFFFFF' }} />
              <Text>guangdongrainbowtourists@gmail.com</Text>
            </Box>
            <Box mb="sm" style={{ display: 'flex', alignItems: 'center' }}>
              <IconMapPin size={20} style={{ marginRight: 10, color: '	#FFFFFF' }} />
              <Text>新界屯門卓爾居3座37樓H室</Text>
            </Box>
          </Box>
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 4 }}>
          <Box p="md" style={{ minHeight: 200 }} display="flex">
            <SimpleGrid cols={{ base: 4, sm: 2 }} spacing="sm">
              {[1, 2, 3, 4].map((num) => (
                <Box
                  key={num}
                  onClick={() => onImageClick(`/${num}.png`)}
                  style={{ cursor: 'pointer' }}
                >
                  <Image
                    src={`/${num}.png`}
                    alt={`Icon ${num}`}
                    width={100}
                    height={100}
                    fit="contain"
                  />
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        </Grid.Col>
      </Grid>
    </Container>
  );
}
