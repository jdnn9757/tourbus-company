'use client';

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { IconCheck, IconMail, IconMapPin, IconPhone, IconUser, IconX } from '@tabler/icons-react';
import ReCAPTCHA from 'react-google-recaptcha';
import {
  Box,
  Button,
  Container,
  Grid,
  Group,
  Image,
  Notification,
  Text,
  Textarea,
  TextInput,
  Title,
  useMantineTheme,
} from '@mantine/core';
import { useForm } from '@mantine/form';

function ContactUs() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const theme = useMantineTheme();

  const imageStyle = {
    objectFit: 'cover',
    borderRadius: '12px',
    border: `2px solid ${theme.colors.gray[3]}`,
    boxShadow: theme.shadows.sm,
    padding: '4px',
    backgroundColor: 'white',
  };

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      phone: (value) => (value.length >= 8 ? null : 'Phone number too short'),
      message: (value) => (value.length >= 5 ? null : 'Message is too short'),
    },
  });

  const handleCaptchaChange = (token: string | null) => {
    setCaptchaVerified(!!token);
  };

  const handleSubmit = async (values: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }) => {
    setLoading(true);
    setError('');

    try {
      // Verify reCAPTCHA first
      if (!captchaVerified) {
        throw new Error('Please verify you are not a robot');
      }

      // Initialize EmailJS with your Public Key (User ID)
      emailjs.init('H5MVDBPWPkBAtIG_V');

      // Send email using EmailJS
      const response = await emailjs.send('service_hb2id9b', 'template_rw69yzd', {
        from_name: values.name,
        from_email: values.email,
        phone: values.phone,
        message: values.message,
        to_email: 'wchiungai@gmail.com',
      });

      if (response.status !== 200) {
        throw new Error('Failed to send email');
      }

      setSubmitted(true);
      form.reset();
      setCaptchaVerified(false);
      recaptchaRef.current?.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : '信息無法送出，請再試一次。Failed to send message. Please try again later.'
      );
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Group justify="center" bg={useMantineTheme().colors.gray[2]} p="md">
        <Title order={2} ta="center" size="h2">
          聯絡我們
        </Title>
      </Group>

      <Container size="xl" py="xl">
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title order={3} mb="md">
              聯繫方式
            </Title>
            <Box mb="sm" style={{ display: 'flex', alignItems: 'center' }}>
              <IconPhone size={20} style={{ marginRight: 10, color: '#228be6' }} />
              <Text>電話：(+852) 6444 8080 (蔡先生), 60817385 (陳先生)</Text>
            </Box>
            <Box mb="sm" style={{ display: 'flex', alignItems: 'center' }}>
              <IconMail size={20} style={{ marginRight: 10, color: '#228be6' }} />
              <Text>電郵地址: guangdongrainbowtourists@gmail.com</Text>
            </Box>
            <Box mb="sm" style={{ display: 'flex', alignItems: 'center' }}>
              <IconMapPin size={20} style={{ marginRight: 10, color: '#228be6' }} />
              <Text>公司地址：新界屯門卓爾居3座37樓H室</Text>
            </Box>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100%',
              }}
            >
              <Image
                src="/6.jpg"
                w="100%"
                maw={600}
                h="auto"
                style={imageStyle}
                alt="廣東長虹旅遊巴士"
              />
            </Box>
            {/*  <Title order={3} mb="md">
              留下您的訊息
            </Title>

            {submitted ? (
              <Notification
                icon={<IconCheck size="1.1rem" />}
                color="teal"
                title="感謝您的留言!"
                mb="xl"
                withCloseButton
                onClose={() => setSubmitted(false)}
              >
                我們已收到您的訊息，會盡快與您聯繫。
              </Notification>
            ) : (
              <form onSubmit={form.onSubmit(handleSubmit)}>
                <TextInput
                  label="姓名"
                  placeholder="您的姓名"
                  required
                  {...form.getInputProps('name')}
                  mb="md"
                />

                <TextInput
                  label="電子郵件"
                  placeholder="您的email"
                  required
                  {...form.getInputProps('email')}
                  mb="md"
                />

                <TextInput
                  label="電話號碼"
                  placeholder="您的電話"
                  {...form.getInputProps('phone')}
                  mb="md"
                />

                <Textarea
                  label="訊息內容"
                  placeholder="請輸入您的訊息..."
                  required
                  minRows={5}
                  {...form.getInputProps('message')}
                  mb="md"
                />

          
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                  onChange={handleCaptchaChange}
                  className="mb-md"
                />

                {error && (
                  <Notification
                    icon={<IconX size="1.1rem" />}
                    color="red"
                    title="錯誤"
                    mb="xl"
                    withCloseButton
                    onClose={() => setError('')}
                  >
                    {error}
                  </Notification>
                )}

                <Group justify="flex-end">
                  <Button
                    type="submit"
                    leftSection={<IconMail size={18} />}
                    loading={loading}
                    disabled={loading || !captchaVerified}
                  >
                    送出訊息
                  </Button>
                </Group>
              </form>
            )} */}
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
}
export default ContactUs;
