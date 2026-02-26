
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, User, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function BlogPage() {
  const blogs = [
    {
      title: "Best Computer Courses After 12th",
      excerpt: "Finished your 12th and confused about the next step? Discover the top high-paying computer courses for 2024...",
      date: "May 10, 2024",
      author: "Admin",
      category: "Career",
      img: PlaceHolderImages.find(i => i.id === 'blog-1')?.imageUrl
    },
    {
      title: "How to Prepare for SSC CGL 2026",
      excerpt: "Cracking SSC CGL requires more than just hard work. Learn the strategic approach to mastering Maths and English...",
      date: "May 5, 2024",
      author: "SSC Expert",
      category: "Exams",
      img: PlaceHolderImages.find(i => i.id === 'blog-2')?.imageUrl
    },
    {
      title: "Career Opportunities After Learning Python",
      excerpt: "Python is the future. From Web Dev to AI, discover where this versatile language can take your professional career...",
      date: "April 28, 2024",
      author: "Tech Lead",
      category: "Programming",
      img: PlaceHolderImages.find(i => i.id === 'course-code')?.imageUrl
    },
    {
      title: "Why Digital Marketing is the Future",
      excerpt: "Every business is going digital. Understand why learning SEO and SMM is the smartest move for young professionals...",
      date: "April 15, 2024",
      author: "Marketing Guru",
      category: "Marketing",
      img: PlaceHolderImages.find(i => i.id === 'course-design')?.imageUrl
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary/10 text-primary border-none">Knowledge Hub</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Latest Education & Career Insights</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Stay updated with the latest trends in technology, government exams, and career planning.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          {blogs.map((blog, i) => (
            <Card key={i} className="overflow-hidden border-none shadow-md group hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={blog.img || ""} 
                  alt={blog.title} 
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">{blog.category}</Badge>
              </div>
              <CardHeader className="space-y-4">
                <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {blog.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {blog.author}</span>
                </div>
                <CardTitle className="text-2xl font-headline group-hover:text-primary transition-colors">
                  <Link href="#">{blog.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">{blog.excerpt}</p>
                <Button variant="link" className="p-0 text-primary font-bold group" asChild>
                  <Link href="#" className="flex items-center">
                    Read Full Article <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6 font-medium italic">Want to receive our career guide directly in your inbox?</p>
          <div className="max-w-md mx-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-grow rounded-md border border-slate-300 px-4 focus:ring-2 focus:ring-primary outline-none"
            />
            <Button className="font-bold">Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
