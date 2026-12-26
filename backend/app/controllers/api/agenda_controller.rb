module Api
  class AgendaController < ApplicationController
    def show
      consultations = Consultation.upcoming
                                  .joins(:subject)
                                  .merge(Subject.pending)
                                  .preload(:subject)

      exams = Subject.upcoming

      render json: {
        consultations: consultations.map do |consultation|
          {
            id: consultation.id,
            subject_id: consultation.subject_id,
            subject_name: consultation.subject.name,
            color: consultation.subject.color,
            starts_at: consultation.starts_at,
            location: consultation.location
          }
        end,

        exams: exams.map do |subject|
          {
            id: subject.id,
            name: subject.name,
            color: subject.color,
            exam_at: subject.exam_at,
            exam_location: subject.exam_location,
            days_left: subject.days_left
          }
        end
      }
    end
  end
end