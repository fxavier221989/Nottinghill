
export interface SchoolArea {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  imageUrl: string;
  category: 'Academics' | 'Sports' | 'Arts' | 'Tech' | 'Common';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
