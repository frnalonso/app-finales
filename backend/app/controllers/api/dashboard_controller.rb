module Api
  class DashboardController < ApplicationController
    def show
      career = Career.first

      unless career
        return render json: {
          career: nil,
          finals: []
        }
      end

      subjects = career.subjects.pending
                       .order(:exam_at, :id)

      render json: {
        career: {
          id: career.id,
          name: career.name,
          total_subjects: career.total_subjects,
          approved_before: career.approved_before,
          approved_count: career.approved_count,
          pending_count: career.pending_count,
          progress: career.progress
        },

        finals: subjects.map do |subject|
          {
            id: subject.id,
            name: subject.name,
            color: subject.color,
            condition: subject.condition,
            regular_until: subject.regular_until,
            exam_at: subject.exam_at,
            exam_location: subject.exam_location,
            days_left: subject.days_left,
            progress: subject.progress
          }
        end
      }
    end
  end
end