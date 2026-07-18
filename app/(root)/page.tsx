import { startNewChat } from '@/features/home/actions/start-new-chat';
import { redirect } from 'next/navigation';
import React from 'react'

const HomePage = async () => {
  const conversationId = await startNewChat();   //intialized a conversation that have this conversationId

  redirect(`/c/${conversationId}`);
}

export default HomePage