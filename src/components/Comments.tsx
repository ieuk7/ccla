'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ThumbsUp, MessageCircle } from 'lucide-react';

const commentsData = [
  {
    id: 'comment-1',
    author: 'Rafaela',
    avatarId: 'avatar-rafaela',
    text: 'Não demorei 10 minutos e consegue R$100 no PIX, muito obrigada pelo presente Coca-Cola',
    time: '7 sem',
    likes: 985,
  },
  {
    id: 'comment-2',
    author: 'Brenda',
    avatarId: 'avatar-brenda',
    text: `Alguem fez hoje (${new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}) e deu certo?`,
    time: '2 h',
    likes: 681,
    reply: {
      id: 'reply-1',
      author: 'Jaina Silva',
      avatarId: 'avatar-jaina',
      text: 'Amiga eu fiz aqui deu super certo, já caiu na conta o dinheiro.',
      time: '1 h',
      likes: 251,
    },
  },
  {
    id: 'comment-3',
    author: 'Vanessa Silva',
    avatarId: 'avatar-vanessa',
    text: 'Enviei para todos meus amigos para eles ganharem tambem, ganhei R$800 reais muito rapido.',
    time: '6 sem',
    likes: 905,
    reply: {
      id: 'reply-2',
      author: 'Vitória Andrade',
      avatarId: 'avatar-vitoria',
      text: 'gente, primeira vez que ganho algo nesses negocios, muito obrigada por me avisa amiga @Vanessa Silva.',
      time: '6 sem',
      likes: 201,
      reply: {
        id: 'reply-3',
        author: 'Vanessa Silva',
        avatarId: 'avatar-vanessa',
        text: 'De nada amiga, parabéns!',
        time: '6 sem',
        likes: 65,
      }
    },
  },
  {
    id: 'comment-4',
    author: 'Marcello Kriollo',
    avatarId: 'avatar-marcello',
    text: 'Surreal!!! R$500 na conta',
    time: '5 sem',
    likes: 452,
  },
  {
    id: 'comment-5',
    author: 'Manoel Santus',
    avatarId: 'avatar-manoel',
    text: 'Obrigado pelos R$50, caiu aqui',
    time: '3 sem',
    likes: 214,
  },
];

const Comment = ({ comment }: { comment: any }) => {
  const avatar = PlaceHolderImages.find((img) => img.id === comment.avatarId);
  return (
    <div className="flex items-start gap-2">
      {avatar && (
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
            <Image
              src={avatar.imageUrl}
              alt={avatar.description}
              fill
              className="object-cover"
              data-ai-hint={avatar.imageHint}
            />
        </div>
      )}
      <div className="flex-1">
        <div className="bg-gray-100 rounded-lg p-3">
          <p className="font-bold text-gray-900 text-sm">{comment.author}</p>
          <p className="text-gray-800 text-sm">{comment.text}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1 pl-3">
          <span>{comment.time}</span>
          <span>·</span>
          <button className="font-bold">Curtir</button>
          <span>·</span>
          <span className="flex items-center gap-1">
            <ThumbsUp className="h-3 w-3 text-blue-500" /> {comment.likes}
          </span>
        </div>
        {comment.reply && (
          <div className="mt-2">
            <Comment comment={comment.reply} />
          </div>
        )}
      </div>
    </div>
  );
};


export function Comments() {
  return (
    <Card className="w-full max-w-md mx-auto bg-white shadow-lg rounded-lg my-4">
      <CardHeader className="p-4 border-b">
        <div className="flex justify-between items-center text-sm font-medium text-gray-500">
            <span>Comentários mais revelantes</span>
            <div className="flex items-center gap-1">
                <ThumbsUp className="h-4 w-4 text-blue-600" />
                <span className="text-blue-600">214.875 curtiram isso.</span>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {commentsData.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
         <div className="text-center text-sm text-blue-600 font-semibold mt-4">
            <a href="#" className="hover:underline">Ver comentários anteriores</a>
        </div>
        <div className="text-center text-sm text-gray-500 mt-2">
            Você precisa estar logado para comentar.
        </div>
      </CardContent>
    </Card>
  );
}
