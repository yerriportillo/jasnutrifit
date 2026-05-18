import Card from '../primitives/Card';
import Icon from '../primitives/Icon';
import Button from '../primitives/Button';

export interface InfoClusterProps {
  className?: string;
}

const InfoCluster = ({ className = '' }: InfoClusterProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${className}`}>
      {/* Location */}
      <Card variant="default">
        <div className="flex flex-col items-center text-center">
          <Icon name="location" size={48} squared className="mb-4" />
          <h3 className="text-[var(--text-xl)] font-display text-[var(--color-text-primary)] mb-2">
            Location
          </h3>
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-4">
            541 Chestnut Street
            <br />
            Lynn, MA 01904
          </p>
          <Button variant="ghost" size="sm">
            Get Directions →
          </Button>
        </div>
      </Card>

      {/* Hours */}
      <Card variant="default">
        <div className="flex flex-col items-center text-center">
          <Icon name="hours" size={48} squared className="mb-4" />
          <h3 className="text-[var(--text-xl)] font-display text-[var(--color-text-primary)] mb-2">
            Hours
          </h3>
          <div className="text-[var(--text-sm)] text-[var(--color-text-secondary)] space-y-1">
            <p>Monday - Friday: 5am - 10pm</p>
            <p>Saturday: 7am - 8pm</p>
            <p>Sunday: 8am - 6pm</p>
          </div>
        </div>
      </Card>

      {/* Contact */}
      <Card variant="default">
        <div className="flex flex-col items-center text-center">
          <Icon name="message" size={48} squared className="mb-4" />
          <h3 className="text-[var(--text-xl)] font-display text-[var(--color-text-primary)] mb-2">
            Contact
          </h3>
          <div className="space-y-3 mb-4">
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              <a
                href="tel:+1234567890"
                className="hover:text-[var(--color-brand-primary)] transition-colors"
              >
                (123) 456-7890
              </a>
            </p>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              <a
                href="mailto:info@jasnutrifit.com"
                className="hover:text-[var(--color-brand-primary)] transition-colors"
              >
                info@jasnutrifit.com
              </a>
            </p>
          </div>
          <Button variant="primary" size="sm">
            WhatsApp Us
          </Button>
        </div>
      </Card>
    </div>
  );
};

InfoCluster.displayName = 'InfoCluster';

export default InfoCluster;
