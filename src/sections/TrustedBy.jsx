import { Shield, Award, Star, Heart, Zap, Globe } from 'lucide-react'

const logos = [
  { Icon: Shield, name: 'ADA Certified' },
  { Icon: Award, name: 'ISO 9001:2015' },
  { Icon: Star, name: 'IDA Member' },
  { Icon: Heart, name: 'WHO Compliant' },
  { Icon: Zap, name: 'NABH Accredited' },
  { Icon: Globe, name: 'CDC Standards' },
]

export default function TrustedBy() {
  return (
    <section className="trusted">
      <div className="container">
        <p className="trusted-label">Trusted & Certified By</p>
        <div className="trusted-logos">
          {logos.map(({ Icon, name }) => (
            <div key={name} className="trusted-logo">
              <Icon size={20} />
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
