import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { MaterialButton } from "@/components/ui/material-button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// Import recommendation images
import shahrukhImage from "@/assets/recommendations/shahrukh-ali-khan.jpg";
import rajivImage from "@/assets/recommendations/rajiv-sindhi.jpg";
import jagatImage from "@/assets/recommendations/jagat-kinkhabwala.jpg";
import ashokImage from "@/assets/recommendations/Ashok-Vasandani.jpg";
import judeImage from "@/assets/recommendations/jude-magima.jpg";

const recommendations = [
  {
    name: "Jagat Kinkhabwala",
    position: "CSR Head",
    relation: "Senior Colleague",
    date: "August 22, 2025",
    image: jagatImage,
    text: "About the work we did together, I found you a competent and committed to work. In fact, having multiple verticals I thought of and shared more authority with the team members and working in a disciplined and time bound manner, we succeeded well on all fronts. Those who performed, came up well and one of them was you. It was your work which spoke and I feel proud of you and happy to learn about your progress."
  },
  {
    name: "Rajive Sindhi",
    position: "Additional General Manager, Dabur India Limited",
    relation: "Direct Manager",
    date: "August 19, 2025",
    image: rajivImage,
    text: "Kamlesh worked with me at Dabur and was directly reporting to me for around 15 years. He is a self starter, very straight forward, sincere, intelligent, hardworking, and meticulous worker with good knowledge of Exim. We had a great time working together on various important projects, related to international supply chain, that were handled successfully maintaining compliances to Customs Act, Foreign trade policies & procedures, FEMA and other collateral Acts. Various supply chain solutions had been worked out to streamline the complex operations, resulting in cost effective and timely deliveries."
  },
  {
    name: "Ashok Vasandani",
    position: "CMD at MINAR Management & Professional Services India",
    relation: "Senior Leader",
    date: "August 5, 2025",
    image: ashokImage,
    text: "It was a pleasure & very satisfying experience to have Mr. Kamlesh Fatania in my Team in Supply Chain Management. He had joined my Team at very early stage of his career. In fact that was his first job. I found him extremely enthusiastic & fast learner. He was always eager to learn new things & used to enquire precisely to know the essence of systems that were created for smooth & flawless working of the whole Supply Chain. And for that, he was ever willing to devote extra time beyond his working hours."
  },
  {
    name: "Shahrukh Adi Khan",
    position: "Former Executive Director - Global Operations at Dabur India Ltd.",
    relation: "Mentor",
    date: "August 4, 2025",
    image: shahrukhImage,
    text: "I have known Kamlesh for 15+ years. All along, he has been sincere, honest and hard-working in executing his duties. Over the years, he has played a key role of ensuring timely supplies of raw materials supplies from Indian sub-continent to Dabur's various international manufacturing hubs across the world. His selfless effort has facilitated a smooth materials supply chain which, in turn, has contributed to high business growth in international markets. Kamlesh has handled materials supply complexities with lots of maturity, meticulousness and high perseverance."
  },
  {
    name: "Jude Magima",
    position: "Retired",
    relation: "Mentor",
    date: "August 2, 2025",
    image: judeImage,
    text: "Kamlesh worked with me for many years. What left an indelible mark on me was his quiet perfection and reliability. His due diligence on every aspect of his work and that helped in accuracy and not having to re do things. Very productive employee."
  }
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export function Recommendations({ trigger }: { trigger: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-light mb-6">
            Professional Recommendations
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-6">
          {recommendations.map((recommendation, index) => (
            <Card key={index} className="p-6 bg-surface hover:bg-surface-variant transition-colors duration-300">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <Avatar className="w-16 h-16 border-2 border-primary/20">
                    <AvatarImage src={recommendation.image} alt={recommendation.name} />
                    <AvatarFallback>{recommendation.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                </div>
                <div className="space-y-4 flex-grow">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-primary">{recommendation.name}</h4>
                    <p className="text-sm text-muted-foreground">{recommendation.position}</p>
                    <div className="flex gap-2 text-xs text-muted-foreground">
                      <span className="px-2 py-1 bg-primary/10 rounded-full">{recommendation.relation}</span>
                      <span className="px-2 py-1 bg-secondary/10 rounded-full">{recommendation.date}</span>
                    </div>
                  </div>
                  <p className="text-foreground italic">"{recommendation.text}"</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default Recommendations;