# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_25_232939) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "careers", force: :cascade do |t|
    t.string "name", null: false
    t.integer "total_subjects", null: false
    t.integer "approved_before", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index "(1)", name: "index_careers_single_record", unique: true
    t.check_constraint "approved_before <= total_subjects", name: "careers_approved_before_valid"
    t.check_constraint "approved_before >= 0", name: "careers_approved_before_non_negative"
    t.check_constraint "total_subjects > 0", name: "careers_total_subjects_positive"
  end

  create_table "consultations", force: :cascade do |t|
    t.bigint "subject_id", null: false
    t.datetime "starts_at", null: false
    t.string "location"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["starts_at"], name: "index_consultations_on_starts_at"
    t.index ["subject_id"], name: "index_consultations_on_subject_id"
  end

  create_table "subjects", force: :cascade do |t|
    t.bigint "career_id", null: false
    t.string "name", null: false
    t.string "color", default: "#3454D1", null: false
    t.integer "condition", default: 0, null: false
    t.date "regular_until"
    t.datetime "exam_at"
    t.string "exam_location"
    t.boolean "approved", default: false, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["career_id"], name: "index_subjects_on_career_id"
    t.check_constraint "condition <> 0 OR regular_until IS NOT NULL", name: "subjects_regular_until_required"
    t.check_constraint "condition = ANY (ARRAY[0, 1])", name: "subjects_valid_condition"
  end

  create_table "unit_items", force: :cascade do |t|
    t.bigint "unit_id", null: false
    t.string "text", null: false
    t.integer "kind", default: 0, null: false
    t.boolean "done", default: false, null: false
    t.integer "position", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["unit_id"], name: "index_unit_items_on_unit_id"
    t.check_constraint "\"position\" >= 0", name: "unit_items_position_non_negative"
    t.check_constraint "kind = ANY (ARRAY[0, 1])", name: "unit_items_valid_kind"
  end

  create_table "units", force: :cascade do |t|
    t.bigint "subject_id", null: false
    t.integer "number", null: false
    t.string "title", null: false
    t.datetime "closed_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["subject_id", "number"], name: "index_units_on_subject_id_and_number", unique: true
    t.index ["subject_id"], name: "index_units_on_subject_id"
    t.check_constraint "number > 0", name: "units_number_positive"
  end

  add_foreign_key "consultations", "subjects"
  add_foreign_key "subjects", "careers"
  add_foreign_key "unit_items", "units"
  add_foreign_key "units", "subjects"
end
