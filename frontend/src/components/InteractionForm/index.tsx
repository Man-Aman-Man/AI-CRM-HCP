import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import FormField from "./FormField";

function InteractionForm() {
  const form = useSelector(
    (state: RootState) =>
      state.interaction
  );

  const {
    history,
    ...formWithoutHistory
  } = form;

  const filled = Object.values(
    formWithoutHistory
  ).filter(
    (value) =>
      value !== "" &&
      value !== null &&
      value !== undefined
  ).length;

  const completion = Math.round(
    (filled /
      Object.keys(
        formWithoutHistory
      ).length) *
      100
  );


  return (
    <div className="bg-white rounded-3xl shadow h-full overflow-auto p-8">
      {/* Header */}

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Log HCP Interaction
        </h1>

        <div className="flex gap-3">
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
            🟢 AI Connected
          </div>

          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
            📋 {completion}% Complete
          </div>

          <div className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-medium">
            ⚡ Updated Now
          </div>
        </div>
      </div>

      {/* Interaction Details */}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          Interaction Details
        </h2>

        <div className="grid grid-cols-2 gap-5">
          <FormField
            label="HCP Name"
            value={form.hcpName}
            placeholder="Dr. Smith"
          />

          <FormField
            label="Interaction Type"
            value={form.interactionType}
            placeholder="Meeting"
          />

          <FormField
            label="Date"
            value={form.date}
          />

          <FormField
            label="Time"
            value={form.time}
          />

          <div className="col-span-2">
            <FormField
              label="Attendees"
              value={form.attendees}
            />
          </div>
        </div>
      </section>

      {/* Discussion */}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          Discussion Details
        </h2>

        <textarea
          value={form.topicsDiscussed}
          readOnly
          placeholder="Topics discussed..."
          className="
            w-full
            border
            rounded-xl
            p-4
            bg-slate-50
            h-32
            resize-none
          "
        />
      </section>

      {/* Materials */}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          Materials Shared
        </h2>

        <div className="grid grid-cols-2 gap-5">
          <FormField
            label="Brochures / Materials"
            value={form.materialsShared}
          />

          <FormField
            label="Samples Distributed"
            value={form.samplesDistributed}
          />
        </div>
      </section>

      {/* Sentiment */}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          HCP Sentiment
        </h2>

        <div className="flex gap-5">
          <div
            className={`
              px-5 py-3 rounded-full border
              ${
                form.sentiment === "positive"
                  ? "bg-green-100 border-green-300"
                  : "bg-slate-50"
              }
            `}
          >
            😊 Positive
          </div>

          <div
            className={`
              px-5 py-3 rounded-full border
              ${
                form.sentiment === "neutral"
                  ? "bg-yellow-100 border-yellow-300"
                  : "bg-slate-50"
              }
            `}
          >
            😐 Neutral
          </div>

          <div
            className={`
              px-5 py-3 rounded-full border
              ${
                form.sentiment === "negative"
                  ? "bg-red-100 border-red-300"
                  : "bg-slate-50"
              }
            `}
          >
            ☹️ Negative
          </div>
        </div>
      </section>

      {/* Outcomes */}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          Outcomes
        </h2>

        <textarea
          value={form.outcomes}
          readOnly
          className="
            w-full
            border
            rounded-xl
            p-4
            bg-slate-50
            h-32
            resize-none
          "
        />
      </section>

      {/* Follow Up */}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">
          Follow-up Actions
        </h2>

        <textarea
          value={form.followUpActions}
          readOnly
          className="
            w-full
            border
            rounded-xl
            p-4
            bg-slate-50
            h-32
            resize-none
          "
        />
      </section>

      {/* AI Insights */}

      <section>
        <h2 className="text-xl font-semibold mb-5">
          AI Insights
        </h2>

        <div className="grid grid-cols-2 gap-5">
          <div className="bg-blue-50 p-5 rounded-2xl">
            <h3 className="font-semibold mb-2">
              Summary
            </h3>

            <p className="text-slate-600">
              {form.aiSummary || "Waiting for AI..."}
            </p>
          </div>

          <div className="bg-purple-50 p-5 rounded-2xl">
            <h3 className="font-semibold mb-2">
              Next Best Action
            </h3>

            <p className="text-slate-600">
              {form.suggestedAction || "Waiting for AI..."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default InteractionForm;