import { useState, useEffect } from 'react'
import { Upload, Button, Card, Typography, message, Space } from 'antd'
import { UploadOutlined } from '@ant-design/icons'

const { Title } = Typography

export default function EmotionTool() {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState<any[]>([])

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/emotion-classification/ambience/predictions/')
        if (res.ok) {
          const json = await res.json()
          setHistory(json)
        }
      } catch (e) {
        // ignore
      }
    }

    loadHistory()
  }, [result])

  const onImageChange = (file: any) => {
    setImageFile(file.originFileObj as File)
    return false
  }

  const onAudioChange = (file: any) => {
    setAudioFile(file.originFileObj as File)
    return false
  }

  const submitImage = async () => {
    if (!imageFile) return message.error('Select an image first')
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('image', imageFile)
  const res = await fetch('http://127.0.0.1:8000/api/emotion-classification/ambience/process_image/', {
        method: 'POST',
        body: fd,
      })
      const json = await res.json()
      setResult({ type: 'image', ok: res.ok, json })
    } catch (e) {
      message.error('Request failed')
    } finally {
      setLoading(false)
    }
  }

  const submitAudio = async () => {
    if (!audioFile) return message.error('Select an audio file first')
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('voice', audioFile)
  const res = await fetch('http://127.0.0.1:8000/api/emotion-classification/ambience/process_voice/', {
        method: 'POST',
        body: fd,
      })
      const json = await res.json()
      setResult({ type: 'audio', ok: res.ok, json })
    } catch (e) {
      message.error('Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <Card style={{ maxWidth: 900, margin: '0 auto' }}>
        <Title level={3}>Emotion tools (Ambience)</Title>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div>
            <Title level={5}>Image (lighting / brightness)</Title>
            <Upload beforeUpload={() => false} maxCount={1} accept="image/*" onChange={(info) => onImageChange(info.file)}>
              <Button icon={<UploadOutlined />}>Select image</Button>
            </Upload>
            <Button type="primary" style={{ marginLeft: 12 }} onClick={submitImage} loading={loading}>Analyze Image</Button>
          </div>

          <div>
            <Title level={5}>Voice (emotion recognition)</Title>
            <Upload beforeUpload={() => false} maxCount={1} accept="audio/*" onChange={(info) => onAudioChange(info.file)}>
              <Button icon={<UploadOutlined />}>Select audio</Button>
            </Upload>
            <Button type="primary" style={{ marginLeft: 12 }} onClick={submitAudio} loading={loading}>Analyze Voice</Button>
          </div>

          <div>
            <Title level={5}>Result</Title>
            <pre style={{ whiteSpace: 'pre-wrap', background: '#fafafa', padding: 12 }}>{result ? JSON.stringify(result, null, 2) : 'No result yet'}</pre>
          </div>

          <div>
            <Title level={5}>Recent predictions</Title>
            <div style={{ maxHeight: 240, overflow: 'auto', background: '#fff', padding: 8 }}>
              {history.length === 0 ? (
                <div style={{ color: '#888' }}>No history yet</div>
              ) : (
                history.map((h) => (
                  <div key={h.id} style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}>
                    <div style={{ fontSize: 12, color: '#666' }}>{new Date(h.created_at).toLocaleString()} — {h.kind}</div>
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{JSON.stringify(h.result, null, 2)}</pre>
                  </div>
                ))
              )}
            </div>
          </div>
        </Space>
      </Card>
    </div>
  )
}
