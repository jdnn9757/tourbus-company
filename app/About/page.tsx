'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Box, Container, Grid, Group, Text, Title, useMantineTheme } from '@mantine/core';

// Dynamically import Image component with SSR disabled
const Image = dynamic(() => import('@mantine/core').then((mod) => mod.Image), {
  ssr: false,
  loading: () => <div style={{ width: '100%', height: 400, background: '#f5f5f5' }} />,
});

function AboutUs() {
  const theme = useMantineTheme();
  const [mounted, setMounted] = useState(false);

  const imageStyle = {
    width: '100%',
    height: '100%',
    minHeight: 400, // Match the content box minHeight
    objectFit: 'cover',
    borderRadius: '8px',
    border: `2px solid ${theme.colors.gray[3]}`,
    padding: '4px',
    backgroundColor: 'white',
  };

  const contentBoxStyle = {
    padding: '1.5rem',
    height: '100%',
    minHeight: 400, // Set minimum height
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    borderLeft: `1px solid ${theme.colors.gray[3]}`,
    borderBottom: `1px solid ${theme.colors.gray[3]}`,
    borderRadius: '8px',
    boxShadow: theme.shadows.sm,
    backgroundColor: theme.colors.gray[0],
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Box>
        <Group justify="center" bg={theme.colors.gray[2]} p="md">
          <Title order={2} ta="center" size="h2">
            關於我們
          </Title>
        </Group>
        <Container size="xl" px="xs" py="sm">
          <div style={{ height: 600, background: '#f5f5f5' }} />
        </Container>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header Section */}
      <Group justify="center" bg={theme.colors.gray[2]} p="md">
        <Title order={2} ta="center" size="h2">
          關於我們
        </Title>
      </Group>

      {/* Content Section */}
      <Container size="xl" px="xs" py="sm">
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box
              style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Image src="/1.png" style={imageStyle} alt="廣東長虹旅遊巴士" />
            </Box>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box style={contentBoxStyle}>
              <Title order={3} ta="center" mb="md" fw={700}>
                廣東長虹旅遊巴士有限公司 - 二十載專業運輸服務
              </Title>

              <Text size={{ base: 'md', md: 'lg' }} mb="sm">
                自二零零四年成立以來，長虹旅遊巴士已發展成為珠三角地區領先的專業運輸服務供應商，我們的優勢包括：
              </Text>

              <Box component="ul" pl={0} style={{ listStyle: 'none' }}>
                <Text component="li" size={{ base: 'md', md: 'lg' }} mb="xs">
                  ✓ 企業交通：廠區通勤、商務接送、員工班車服務
                </Text>
                <Text component="li" size={{ base: 'md', md: 'lg' }} mb="xs">
                  ✓ 教育運輸：學童校車、學校活動專車
                </Text>
                <Text component="li" size={{ base: 'md', md: 'lg' }} mb="xs">
                  ✓ 旅遊專線：直達大嶼山寶蓮寺、天壇大佛、大澳漁村等景點
                </Text>
                <Text component="li" size={{ base: 'md', md: 'lg' }} mb="xs">
                  ✓ 特殊服務：婚禮花車、機場接送、宴會專車
                </Text>
                <Text component="li" size={{ base: 'md', md: 'lg' }} mb="xs">
                  ✓ 長期合約：屋邨巴士、機構穿梭專線
                </Text>
                <Text component="li" size={{ base: 'md', md: 'lg' }} mb="xs">
                  ✓ 全套服務：代辦禁區許可證、行程規劃建議
                </Text>
              </Box>

              <Text size={{ base: 'md', md: 'lg' }} mt="sm">
                服務對象涵蓋政府部門、教育機構、企業客戶及旅行社，憑藉業界領先的車隊管理系統，提供安全、準時、舒適的運輸體驗。所有服務均附專業旅遊諮詢，價格透明合理。
              </Text>

              <Text size={{ base: 'md', md: 'lg' }} ta="center" fw={500} mt="md">
                📞 服務諮詢熱線：
                <br />
                (+852) 6444 8080 (蔡先生)
                <br />
                6081 7385 (陳先生)
                <br />
                📧 guangdongrainbowtourists@gmail.com
              </Text>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}

export default AboutUs;
