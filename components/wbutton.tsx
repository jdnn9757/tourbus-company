'use client';

import { useState } from 'react';
import { IconBrandWechat, IconBrandWhatsapp, IconChevronRight } from '@tabler/icons-react';
import { Button, Group, Image, Modal } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';

export default function SocialLinks() {
  const phoneNumber = '64448080';
  const message = '你好，蔡先生!我對你的服務感興趣。';
  const encodedMessage = encodeURIComponent(message);
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  const isMobile = useMediaQuery('(max-width: 768px)');

  // Modal controls
  const [opened, { open, close }] = useDisclosure(false);
  const [isVisible, setIsVisible] = useState(!isMobile);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <>
      {/* Main container */}
      <div
        style={{
          position: 'fixed',
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 1000,
          display: 'flex',
          transition: 'transform 0.3s ease',
          transform: isVisible ? 'translateX(0)' : 'translateX(calc(100% - 40px))',
        }}
      >
        {/* Toggle button - now on the left */}
        <Button
          onClick={toggleVisibility}
          radius="xl"
          style={{
            width: '40px',
            height: '40px',
            padding: 0,
            alignSelf: 'center',
            transform: isVisible ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
            background: 'green',
          }}
        >
          <IconChevronRight size={20} />
        </Button>

        {/* Social buttons */}
        <Group
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            padding: '8px',
            background: 'white',
            borderRadius: '20px 20px 20px 20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            marginRight: '8px',
          }}
        >
          {/* WhatsApp Button */}
          <Button
            radius="xl"
            component="a"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            color="green"
            style={{ width: '40px', height: '40px', padding: 0 }}
          >
            <IconBrandWhatsapp size={20} />
          </Button>

          {/* WeChat Button with Modal Trigger */}
          <Button
            radius="xl"
            onClick={open}
            color="green"
            style={{ width: '40px', height: '40px', padding: 0 }}
          >
            <IconBrandWechat size={20} />
          </Button>
        </Group>
      </div>

      {/* WeChat QR Code Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title="如欲與我們聯絡，請掃描二維碼"
        centered
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        <Image
          src="/wechatqrcode.png"
          alt="WeChat QR Code"
          width={300}
          height={300}
          style={{ margin: '0 auto' }}
        />
        <p style={{ textAlign: 'center', marginTop: 16 }}>
          請掃描上面的二維碼，方可添加我們的微信號碼。
        </p>
      </Modal>
    </>
  );
}
