'use client';

import { usePathname } from 'next/navigation';
import { Box, Burger, Container, Flex, Menu, NavLink, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import styles from './styles.module.css';

const data = [
  { label: '首頁', href: '/' },
  { label: '關於我們', href: '/About' },
  { label: '服務', href: '/Services' },
  { label: '聯絡我們', href: '/Contact' },
];

function Headers() {
  const pathname = usePathname();
  const [opened, { toggle, close }] = useDisclosure(false);

  const currentItemLabel = data.find((item) => pathname === item.href)?.label || 'Menu';

  const items = data.map((item) => (
    <NavLink
      key={item.label}
      href={item.href}
      active={pathname === item.href}
      label={item.label}
      color="gray"
      variant="filled"
      styles={(theme: any) => ({
        root: {
          padding: '8px 16px',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: '1rem',
          whiteSpace: 'nowrap',
          '&:hover': {
            backgroundColor: theme.colors.gray[2],
          },
        },
        active: {
          backgroundColor: theme.colors.blue[1],
          color: theme.colors.blue[7],
          fontWeight: 600,
        },
      })}
    />
  ));

  const menuItems = data.map((item) => (
    <Menu.Item
      key={item.label}
      component="a"
      href={item.href}
      className={styles.item}
      data-active={pathname === item.href}
      onClick={close}
    >
      {item.label}
    </Menu.Item>
  ));

  return (
    <Box
      py="md"
      px={{ base: 'md', sm: 'lg', md: 'xl' }}
      style={{ backgroundColor: '#a8adad', position: 'sticky', top: 0, zIndex: 1000 }}
    >
      <Container size="xl">
        <Flex justify="space-between" align="center">
          <Text
            fw={700}
            size="xl"
            style={{
              whiteSpace: 'nowrap',
              marginRight: '40px',
              color: '#000000',
              textDecoration: 'none',
            }}
          >
            <a href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              廣東長虹旅遊巴士有限公司
            </a>
          </Text>

          <Box visibleFrom="sm">
            <Flex gap="sm">{items}</Flex>
          </Box>

          <Box hiddenFrom="sm">
            <Flex align="center" gap="sm">
              <Text size="sm" fw={500} c="black">
                {' '}
                {currentItemLabel}
              </Text>

              <Menu
                width={200}
                position="bottom-end"
                offset={10}
                withArrow
                transitionProps={{ transition: 'pop-top-right' }}
                withinPortal={false}
                onClose={close}
                opened={opened}
                onChange={toggle}
              >
                <Menu.Target>
                  <Burger
                    opened={opened}
                    onClick={toggle}
                    size="sm"
                    aria-label="Toggle navigation"
                    styles={{
                      root: {
                        '&:hover': {
                          backgroundColor: 'rgba(0, 0, 0, 0.05)',
                        },
                      },
                    }}
                  />
                </Menu.Target>
                <Menu.Dropdown>{menuItems}</Menu.Dropdown>
              </Menu>
            </Flex>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}

export default Headers;
