'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [items, setItems] = useState<any[]>([])
  const [comments, setComments] = useState<any[]>([])
  const [newItem, setNewItem] = useState('')
  const [newComment, setNewComment] = useState('')

  const listId = '11111111-1111-1111-1111-111111111111'

  useEffect(() => {
    loadItems()
    loadComments()

    const itemsChannel = supabase
      .channel('items-live')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'items'
        },
        () => loadItems()
      )
      .subscribe()

    const commentsChannel = supabase
      .channel('comments-live')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'comments'
        },
        () => loadComments()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(itemsChannel)
      supabase.removeChannel(commentsChannel)
    }
  }, [])

  const loadItems = async () => {
    const { data } = await supabase
      .from('items')
      .select('*')
      .order('created_at')

    setItems(data || [])
  }

  const loadComments = async () => {
    const { data } = await supabase
      .from('comments')
      .select('*')
      .order('created_at')

    setComments(data || [])
  }

  const addItem = async () => {
    if (!newItem.trim()) return

    await supabase.from('items').insert({
      text: newItem,
      list_id: listId
    })

    setNewItem('')
  }

  const toggleItem = async (id: string, checked: boolean) => {
    await supabase
      .from('items')
      .update({
        checked: !checked
      })
      .eq('id', id)
  }

  const addComment = async () => {
    if (!newComment.trim()) return

    await supabase.from('comments').insert({
      list_id: listId,
      username: 'Usuario',
      message: newComment
    })

    setNewComment('')
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: '#090909',
      color: 'white',
      fontFamily: 'sans-serif',
      padding: '20px',
      maxWidth: '520px',
      margin: '0 auto'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h1 style={{
          fontSize: '32px',
          margin: 0
        }}>
          KluskisApp
        </h1>

        <button style={{
          background: '#151515',
          border: '1px solid #222',
          color: 'white',
          padding: '10px 14px',
          borderRadius: '12px'
        }}>
          Compartir
        </button>
      </div>

      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '25px'
      }}>
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder='Añadir producto...'
          style={{
            flex: 1,
            padding: '16px',
            background: '#151515',
            border: '1px solid #222',
            borderRadius: '14px',
            color: 'white',
            fontSize: '16px'
          }}
        />

        <button
          onClick={addItem}
          style={{
            background: 'white',
            color: 'black',
            border: 'none',
            borderRadius: '14px',
            padding: '0 20px',
            fontWeight: 'bold'
          }}
        >
          +
        </button>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '35px'
      }}>
        {items.map(item => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id, item.checked)}
            style={{
              background: '#151515',
              border: '1px solid #222',
              borderRadius: '16px',
              padding: '18px',
              display: 'flex',
              gap: '14px',
              alignItems: 'center'
            }}
          >
            <input
              type='checkbox'
              checked={item.checked}
              readOnly
            />

            <span style={{
              fontSize: '17px',
              textDecoration: item.checked ? 'line-through' : 'none',
              opacity: item.checked ? 0.5 : 1
            }}>
              {item.text}
            </span>
          </div>
        ))}
      </div>

      <h2 style={{
        marginBottom: '15px'
      }}>
        Comentarios
      </h2>

      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '18px'
      }}>
        <input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder='Escribir comentario...'
          style={{
            flex: 1,
            padding: '14px',
            background: '#151515',
            border: '1px solid #222',
            borderRadius: '14px',
            color: 'white'
          }}
        />

        <button
          onClick={addComment}
          style={{
            background: 'white',
            color: 'black',
            border: 'none',
            borderRadius: '14px',
            padding: '0 18px',
            fontWeight: 'bold'
          }}
        >
          Enviar
        </button>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {comments.map(comment => (
          <div
            key={comment.id}
            style={{
              background: '#151515',
              border: '1px solid #222',
              borderRadius: '16px',
              padding: '16px'
            }}
          >
            <div style={{
              fontWeight: 'bold',
              marginBottom: '6px'
            }}>
              {comment.username}
            </div>

            <div style={{
              opacity: 0.9
            }}>
              {comment.message}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}