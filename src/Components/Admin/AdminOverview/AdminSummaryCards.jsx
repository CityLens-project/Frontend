import {
  Users,
  UserCheck,
  MessageSquare,
  Clock,
} from "lucide-react";

import { adminSummaryCards } from "../../../Data/adminOverview";

const icons = {
  users: Users,
  active: UserCheck,
  complaints: MessageSquare,
  pending: Clock,
};

function AdminSummaryCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {adminSummaryCards.map((card) => {
        const Icon = icons[card.type];

        return (
          <div
            key={card.type}
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-[#71829F] font-medium">
                {card.title}
              </p>

              <Icon size={19} className="text-[#71829F]" strokeWidth={1.8} />
            </div>

            <h3 className="text-[28px] font-bold text-[#172033] leading-none">
              {card.value}
            </h3>

            <p className="text-sm text-[#7B8494] mt-2">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default AdminSummaryCards;
