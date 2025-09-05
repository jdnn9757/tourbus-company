'use client';

import React from 'react';
import { IconBuildingSkyscraper, IconSchool, IconShieldCheck } from '@tabler/icons-react';
import { Box, Container, Grid, Group, Image, Text, Title, useMantineTheme } from '@mantine/core';

function Services() {
  const theme = useMantineTheme();

  // Common styles for images
  const imageContainerStyle = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const imageStyle = {
    width: '100%',
    maxWidth: 500,
    height: '100%',
    maxHeight: 400,
    objectFit: 'cover',
    borderRadius: '12px',
    border: `2px solid ${theme.colors.gray[3]}`,
    boxShadow: theme.shadows.sm,
    padding: '4px',
    backgroundColor: 'white',
  };

  // Common styles for content boxes
  const contentBoxStyle = {
    padding: '1.5rem',
    height: '100%',
    minHeight: 400, // Set minimum height to match images
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    borderLeft: `1px solid ${theme.colors.gray[3]}`,
    borderBottom: `1px solid ${theme.colors.gray[3]}`,
    borderRadius: '8px',
    boxShadow: theme.shadows.sm,
    backgroundColor: theme.colors.gray[0],
  };

  // Title with icon component
  const ServiceTitle = ({
    icon: Icon,
    children,
  }: {
    icon: React.ElementType;
    children: React.ReactNode;
  }) => (
    <Group gap="sm" mb="md" align="center">
      <Icon size={32} color={theme.colors.blue[6]} />
      <Title order={3} fw={800} size="h2">
        {children}
      </Title>
    </Group>
  );

  return (
    <Box>
      {/* Header Section */}
      <Group justify="center" bg={theme.colors.gray[2]} p="md">
        <Title order={2} ta="center" size="h2">
          服務範疇
        </Title>
      </Group>

      {/* Content Section */}
      <Container size="xl" px="xs" py="xl">
        <Grid gutter="xl" mb="xl" align="stretch">
          {' '}
          {/* Changed align to stretch */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box style={imageContainerStyle}>
              <Image src="/2.png" style={imageStyle} alt="Core services" radius="md" />
            </Box>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box style={contentBoxStyle}>
              <ServiceTitle icon={IconShieldCheck}>核心服務優勢</ServiceTitle>
              <Text size="lg" mb="sm">
                本公司擁有二十餘年旅遊巴士營運經驗，專營各類高端運輸服務，包括：
              </Text>
              <Box component="ul" pl={0} style={{ listStyle: 'none' }}>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>專業司機</strong>：平均10年以上經驗，熟悉本地路線及景點
                </Text>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>安全認證</strong>：全車隊通過香港運輸署最高安全標準檢驗
                </Text>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>靈活方案</strong>：按需提供日租、月租及長期合約服務
                </Text>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>GPS監控</strong>：實時車輛追蹤系統，確保行程準時安全
                </Text>
              </Box>
            </Box>
          </Grid.Col>
        </Grid>

        {/* Second Combination: Description Left, Image Right */}
        <Grid gutter="xl" mb="xl" align="stretch">
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 2, md: 1 }}>
            <Box style={contentBoxStyle}>
              <ServiceTitle icon={IconBuildingSkyscraper}>企業交通方案</ServiceTitle>
              <Box component="ul" pl={0} style={{ listStyle: 'none' }}>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>廠區通勤專線</strong>：東莞、深圳、珠海工業區專線
                </Text>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>高管商務接送</strong>：配備VIP車廂
                </Text>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>員工班車定製服務</strong>：彈性路線規劃
                </Text>
              </Box>
            </Box>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 1, md: 2 }}>
            <Box style={imageContainerStyle}>
              <Image src="/8.jpg" style={imageStyle} alt="Corporate transportation" radius="md" />
            </Box>
          </Grid.Col>
        </Grid>

        {/* Third Combination: Image Left, Description Right */}
        <Grid gutter="xl" align="stretch">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box style={imageContainerStyle}>
              <Image src="/4.png" style={imageStyle} alt="Education services" radius="md" />
            </Box>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box style={contentBoxStyle}>
              <ServiceTitle icon={IconSchool}>教育機構專案</ServiceTitle>
              <Box component="ul" pl={0} style={{ listStyle: 'none' }}>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>學童校車服務</strong>：含安全監護員
                </Text>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>學校活動專車</strong>：可載運動器材
                </Text>
                <Text component="li" size="lg" mb="xs">
                  ✓ <strong>畢業旅行全包服務</strong>：一站式解決方案
                </Text>
              </Box>
              <Text size="lg" mt="sm">
                我們同時提供<strong>24小時緊急支援服務</strong>，所有合約均包含：
                <br />- 1000萬港元第三者責任保險
                <br />- 專業行程規劃諮詢
                <br />- 禁區通行證代辦服務
              </Text>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}

export default Services;
