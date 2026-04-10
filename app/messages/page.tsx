'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Search, Send, Phone, Video, MoreVertical, ArrowLeft, MessageCircle } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Avatar from '@/components/ui/Avatar';
import { mockConversations, Conversation } from '@/lib/mockData';

export default function MessagesPage() {
  const t = useTranslations('messages');
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = mockConversations.filter(conv =>
    conv.provider.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalUnread = mockConversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    // In a real app, this would send the message
    setNewMessage('');
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Page Header */}
        <div className="pb-4 flex-shrink-0">
          <h1 className="text-4xl font-semibold text-slate-900 mb-2 tracking-tight">{t('title')}</h1>
          <p className="text-lg text-slate-500">
            {t('subtitle')}
            {totalUnread > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-sm font-semibold rounded-full">
                {totalUnread} {t('unread')}
              </span>
            )}
          </p>
        </div>

        {/* Messages Container */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex-1 min-h-0">
          <div className="flex h-full">
            {/* Conversations List */}
            <div className={`w-full md:w-80 lg:w-96 border-r border-slate-200 flex flex-col ${
              selectedConversation ? 'hidden md:flex' : 'flex'
            }`}>
              {/* Search */}
              <div className="p-4 border-b border-slate-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={t('searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                  />
                </div>
              </div>

              {/* Conversations */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.length > 0 ? (
                  filteredConversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      className={`w-full p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left ${
                        selectedConversation?.id === conversation.id ? 'bg-pool-blue/5' : ''
                      }`}
                    >
                      <div className="relative flex-shrink-0">
                        <Avatar
                          src={conversation.provider.avatar}
                          alt={conversation.provider.name}
                          size="lg"
                        />
                        {conversation.unreadCount > 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                            {conversation.unreadCount}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-slate-900 truncate">
                            {conversation.provider.name}
                          </h3>
                          <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                            {conversation.lastMessageTime}
                          </span>
                        </div>
                        <p className={`text-sm truncate ${
                          conversation.unreadCount > 0 ? 'text-slate-900 font-medium' : 'text-slate-500'
                        }`}>
                          {conversation.lastMessage}
                        </p>
                        <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${
                          conversation.provider.roleType === 'Maintainer'
                            ? 'bg-blue-50 text-blue-700'
                            : conversation.provider.roleType === 'Builder'
                              ? 'bg-purple-50 text-purple-700'
                              : 'bg-green-50 text-green-700'
                        }`}>
                          {conversation.provider.roleType}
                        </span>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                    <MessageCircle className="w-12 h-12 text-slate-200 mb-3" />
                    <p className="text-slate-500">{t('noConversations')}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Chat Area */}
            <div className={`flex-1 flex flex-col ${
              selectedConversation ? 'flex' : 'hidden md:flex'
            }`}>
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSelectedConversation(null)}
                        className="md:hidden p-2 hover:bg-slate-100 rounded-lg"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <Avatar
                        src={selectedConversation.provider.avatar}
                        alt={selectedConversation.provider.name}
                        size="md"
                      />
                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {selectedConversation.provider.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {selectedConversation.provider.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Phone className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Video className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5 text-slate-600" />
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedConversation.messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${message.isOwn ? 'order-2' : ''}`}>
                          <div
                            className={`px-4 py-2.5 rounded-2xl ${
                              message.isOwn
                                ? 'bg-gradient-primary text-white rounded-br-md'
                                : 'bg-slate-100 text-slate-900 rounded-bl-md'
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                          </div>
                          <p className={`text-xs text-slate-400 mt-1 ${
                            message.isOwn ? 'text-right' : ''
                          }`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-slate-200">
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        placeholder={t('typePlaceholder')}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="p-3 bg-gradient-primary text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <MessageCircle className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {t('selectConversation')}
                  </h3>
                  <p className="text-sm text-slate-500 max-w-xs">
                    {t('selectConversationDesc')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
